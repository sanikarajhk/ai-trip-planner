"use client";

import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Send, Loader2, Sparkles, MapPin, Calendar, Users, DollarSign, Heart, CheckCircle2, Plane, Share2 } from 'lucide-react';
import React, { useState, useRef, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import Link from 'next/link';
import ShareTripModal from '@/components/ShareTripModal';
import {
  getStaticCoordinates,
  extractRouteFromText,
  detectUserIntent,
} from '@/lib/geocoding';

export { extractRouteFromText, detectUserIntent };

type ChatMessage = {
  role: string;
  parts: { text: string }[];
};

export type CollectedDetails = {
  source?: string;
  destination?: string;
  coordinates?: [number, number];
  duration?: string;
  startDate?: string;
  groupSize?: string;
  budget?: string;
  interests?: string[];
  tripId?: string;
};

export type ChatBoxProps = {
  initialPrompt?: string;
  onTripDetailsUpdate?: (details: {
    source?: string;
    destination?: string;
    coordinates?: [number, number];
    duration?: string;
    startDate?: string;
    groupSize?: string;
    budget?: string;
    interests?: string[];
    suggestions?: any;
    itinerary?: any;
    tripId?: string;
    targetTab?: 'map' | 'suggestions' | 'itinerary';
  }) => void;
};

function ChatBox({ initialPrompt, onTripDetailsUpdate }: ChatBoxProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      parts: [
        {
          text: "Hi there! I'm your AI Travel Concierge. Tell me where you'd love to go, and I'll help you plan the perfect trip!",
        },
      ],
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [savedTripId, setSavedTripId] = useState<string | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [collected, setCollected] = useState<CollectedDetails>({});

  const messagesRef = useRef(messages);
  messagesRef.current = messages;
  const collectedRef = useRef(collected);
  collectedRef.current = collected;

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isSendingRef = useRef(false);
  const hasProcessedPendingPromptRef = useRef(false);
  const { user } = useUser();
  const createTrip = useMutation(api.trips.createTrip);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const onSend = async (overrideText?: string) => {
    const userText = (typeof overrideText === 'string' ? overrideText : input).trim();
    if (!userText || loading || isSendingRef.current) return;
    isSendingRef.current = true;

    if (overrideText === undefined) {
      setInput('');
    }

    const newMessages: ChatMessage[] = [...messagesRef.current, { role: 'user', parts: [{ text: userText }] }];
    setMessages(newMessages);

    // Immediate structured extraction for source, destination, duration, date from user query
    const extractedRoute = extractRouteFromText(userText);
    const intent = detectUserIntent(userText);
    let currentCollected = { ...collectedRef.current };
    if (extractedRoute.source) currentCollected.source = extractedRoute.source;
    if (extractedRoute.destination) {
      if (currentCollected.destination && currentCollected.destination.toLowerCase() !== extractedRoute.destination.toLowerCase()) {
        // Destination changed: clear old coordinates so map doesn't retain old location
        currentCollected.coordinates = undefined;
      }
      currentCollected.destination = extractedRoute.destination;
      // Immediate static coordinate resolution for instant map update
      const staticCoords = getStaticCoordinates(extractedRoute.destination);
      if (staticCoords) {
        currentCollected.coordinates = staticCoords;
      }
    }
    if (extractedRoute.duration && !currentCollected.duration) currentCollected.duration = extractedRoute.duration;
    if (extractedRoute.startDate) currentCollected.startDate = extractedRoute.startDate;

    if (
      extractedRoute.source ||
      extractedRoute.destination ||
      extractedRoute.duration ||
      extractedRoute.startDate ||
      intent.targetTab
    ) {
      setCollected(currentCollected);
      onTripDetailsUpdate?.({ ...currentCollected, targetTab: intent.targetTab });
    }

    // Free-tier optimization: Handle simple greetings & help locally without consuming Gemini API tokens
    const cleanQuery = userText.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();
    const isGreeting = /^(hi|hello|hey|hola|good morning|good evening|greetings|hey there)$/i.test(cleanQuery);
    const isHelp = /^(help|how does this work|what can you do|how to use)$/i.test(cleanQuery);

    if (isGreeting && !currentCollected.destination) {
      const greetingReply = "Hello! I'm your AI Travel Concierge. Tell me where you'd love to go, how many days you're planning, or what kind of trip you have in mind!";
      setMessages([...newMessages, { role: 'model', parts: [{ text: greetingReply }] }]);
      isSendingRef.current = false;
      return;
    }

    if (isHelp) {
      const helpReply = "I'm here to help you plan your ideal trip! You can:\n• Enter a destination (e.g. 'Paris for 3 days')\n• Ask for recommendations ('Best places to visit in Tokyo')\n• Specify your budget and group ('Budget trip to Bali for 2')\n• Or ask for a complete day-by-day itinerary!\n\nWhere would you like to travel?";
      setMessages([...newMessages, { role: 'model', parts: [{ text: helpReply }] }]);
      isSendingRef.current = false;
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/arcjet/aimodel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages, collected: currentCollected }),
      });

      const rawText = await res.text();

      if (!res.ok) {
        console.error('API error:', res.status, rawText);
        let errorMsg = 'The AI service is momentarily busy. Please try again in a moment.';
        try {
          const errObj = JSON.parse(rawText);
          if (errObj?.error) {
            errorMsg = typeof errObj.error === 'string' ? errObj.error : JSON.stringify(errObj.error);
          }
        } catch {}

        if (
          res.status === 429 ||
          errorMsg.toLowerCase().includes('quota') ||
          errorMsg.toLowerCase().includes('limit reached') ||
          errorMsg.toLowerCase().includes('resource_exhausted')
        ) {
          errorMsg = 'AI usage limit reached for now. Please try again later.';
        }

        setMessages([
          ...newMessages,
          { role: 'model', parts: [{ text: errorMsg }] },
        ]);
        return;
      }

      let parsedData: any = null;
      try {
        const outer = JSON.parse(rawText);
        const resultString = outer.result || '';
        const cleaned = resultString.replace(/```json|```/g, '').trim();
        parsedData = JSON.parse(cleaned);
      } catch (err) {
        // Model may have returned raw text
        try {
          const outer = JSON.parse(rawText);
          parsedData = { resp: outer.result || rawText };
        } catch {
          parsedData = { resp: rawText };
        }
      }

      const replyText = parsedData?.resp || 'I have updated your trip details!';
      const extracted = parsedData?.extracted;
      const suggestions = parsedData?.suggestions;

      // Update collected details state
      let updatedCollected = { ...collectedRef.current };
      if (currentCollected.source) updatedCollected.source = currentCollected.source;
      if (currentCollected.startDate) updatedCollected.startDate = currentCollected.startDate;
      if (extracted) {
        if (extracted.source) updatedCollected.source = extracted.source;
        if (extracted.destination) {
          if (
            updatedCollected.destination &&
            updatedCollected.destination.toLowerCase() !== extracted.destination.toLowerCase()
          ) {
            updatedCollected.coordinates = extracted.coordinates || undefined;
          }
          updatedCollected.destination = extracted.destination;
        }
        if (extracted.coordinates) {
          updatedCollected.coordinates = extracted.coordinates;
        } else if (updatedCollected.destination && !updatedCollected.coordinates) {
          const quick = getStaticCoordinates(updatedCollected.destination);
          if (quick) updatedCollected.coordinates = quick;
        }
        if (extracted.duration) updatedCollected.duration = extracted.duration;
        if (extracted.startDate) updatedCollected.startDate = extracted.startDate;
        if (extracted.groupSize) updatedCollected.groupSize = extracted.groupSize;
        if (extracted.budget) updatedCollected.budget = extracted.budget;
        if (extracted.interests) updatedCollected.interests = extracted.interests;
      }

      // Accept itinerary directly when generated by the model
      const itinerary =
        parsedData?.itinerary?.days && parsedData.itinerary.days.length > 0
          ? parsedData.itinerary
          : null;

      // When an itinerary is created, ensure all collected metadata reflects the plan
      if (itinerary) {
        if (!updatedCollected.destination && itinerary.tripTitle) {
          updatedCollected.destination = itinerary.tripTitle.replace(/^Trip to\s+/i, '');
        }
        if (!updatedCollected.duration && itinerary.days) {
          updatedCollected.duration = `${itinerary.days.length} Days`;
        }
        if (!updatedCollected.groupSize) updatedCollected.groupSize = 'Solo';
        if (!updatedCollected.budget) updatedCollected.budget = 'Moderate';
        if (!updatedCollected.interests || updatedCollected.interests.length === 0) {
          updatedCollected.interests = ['Sightseeing', 'Culture'];
        }
      }
      setCollected(updatedCollected);

      // Notify parent page
      onTripDetailsUpdate?.({
        ...updatedCollected,
        suggestions,
        itinerary,
        targetTab: intent.targetTab,
      });

      // Save to Convex when itinerary is ready and user is authenticated
      if (itinerary && user?.id) {
        try {
          const tripId = await createTrip({
            userId: user.id,
            destination: updatedCollected.destination || 'Trip',
            duration: updatedCollected.duration || 'Multiple Days',
            budget: updatedCollected.budget || 'Moderate',
            groupSize: updatedCollected.groupSize || 'Solo',
            interests: updatedCollected.interests || [],
            tripTitle: itinerary.tripTitle || `Trip to ${updatedCollected.destination}`,
            itinerary: itinerary,
            hotels: suggestions?.hotels,
            places: suggestions?.places,
            coordinates: updatedCollected.coordinates,
            ownerName: user.fullName || user.firstName || user.username || undefined,
            ownerEmail: user.primaryEmailAddress?.emailAddress || undefined,
          });
          setSavedTripId(tripId as string);
          onTripDetailsUpdate?.({
            tripId: tripId as string,
          });
        } catch (saveErr) {
          console.error('Failed to auto-save trip to Convex:', saveErr);
        }
      }

      setMessages([...newMessages, { role: 'model', parts: [{ text: replyText }] }]);
    } catch (err) {
      console.error('Request failed:', err);
      setMessages([
        ...newMessages,
        { role: 'model', parts: [{ text: 'Sorry, I ran into an issue processing your request. Please try again.' }] },
      ]);
    } finally {
      isSendingRef.current = false;
      setLoading(false);
    }
  };

  useEffect(() => {
    if (hasProcessedPendingPromptRef.current) return;
    if (typeof window === 'undefined') return;

    try {
      const pendingPrompt = initialPrompt || sessionStorage.getItem('pending_trip_prompt');
      if (pendingPrompt && pendingPrompt.trim()) {
        sessionStorage.removeItem('pending_trip_prompt');
        hasProcessedPendingPromptRef.current = true;
        onSend(pendingPrompt.trim());
      }
    } catch (e) {
      console.error('Error handling pending trip prompt:', e);
    }
  }, []);

  const getFlightsHref = () => {
    const params = new URLSearchParams();
    if (collected.source && collected.source.trim()) params.set('source', collected.source.trim());
    if (collected.destination && collected.destination.trim()) params.set('destination', collected.destination.trim());
    if (collected.startDate && collected.startDate.trim()) params.set('date', collected.startDate.trim());
    const query = params.toString();
    return query ? `/flights?${query}` : '/flights';
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!loading && !isSendingRef.current && input.trim()) {
        onSend();
      }
    }
  };

  return (
    <div className='h-[85vh] flex flex-col border rounded-2xl bg-card overflow-hidden shadow-sm'>
      {/* Criteria progress tracker */}
      <div className='bg-muted/40 border-b px-4 py-2.5 flex items-center justify-between text-xs overflow-x-auto gap-2'>
        <div className='flex items-center gap-1.5 font-medium text-muted-foreground shrink-0'>
          <Sparkles className='w-3.5 h-3.5 text-primary' /> Details:
        </div>
        <div className='flex items-center gap-2'>
          {collected.source && (
            <span className='flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'>
              <MapPin className='w-3 h-3' />
              From: {collected.source.split(',')[0]}
            </span>
          )}
          <span
            className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors ${
              collected.destination ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-muted text-muted-foreground'
            }`}
          >
            <MapPin className='w-3 h-3' />
            {collected.destination ? collected.destination.split(',')[0] : 'Destination'}
          </span>
          <span
            className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors ${
              collected.duration ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-muted text-muted-foreground'
            }`}
          >
            <Calendar className='w-3 h-3' />
            {collected.duration ? collected.duration : 'Days'}
          </span>
          <span
            className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors ${
              collected.groupSize ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-muted text-muted-foreground'
            }`}
          >
            <Users className='w-3 h-3' />
            {collected.groupSize ? collected.groupSize : 'Group'}
          </span>
          <span
            className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors ${
              collected.budget ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-muted text-muted-foreground'
            }`}
          >
            <DollarSign className='w-3 h-3' />
            {collected.budget ? collected.budget : 'Budget'}
          </span>
          <span
            className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors ${
              collected.interests && collected.interests.length > 0
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                : 'bg-muted text-muted-foreground'
            }`}
          >
            <Heart className='w-3 h-3' />
            {collected.interests && collected.interests.length > 0 ? `${collected.interests.length} Interests` : 'Interests'}
          </span>

          <Link href={getFlightsHref()} className='shrink-0'>
            <Button
              variant="outline"
              size="sm"
              className="h-6 px-2.5 text-[11px] font-semibold flex items-center gap-1 text-primary border-primary/30 hover:bg-primary hover:text-white rounded-full transition-all"
            >
              <Plane className="w-3 h-3" /> Flights
            </Button>
          </Link>
        </div>
      </div>

      {/* Messages view */}
      <section className='flex-1 overflow-y-auto p-4 space-y-3'>
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-primary text-primary-foreground rounded-br-xs'
                  : 'bg-muted/70 text-foreground border border-border/50 rounded-bl-xs'
              }`}
            >
              {msg.parts[0].text}
            </div>
          </div>
        ))}

        {loading && (
          <div className='flex justify-start'>
            <div className='bg-muted/70 text-muted-foreground px-4 py-2.5 rounded-2xl rounded-bl-xs text-xs flex items-center gap-2 border border-border/50'>
              <Loader2 className='w-3.5 h-3.5 animate-spin text-primary' />
              <span>
                {collected.destination
                  ? `Crafting your ${collected.destination.split(',')[0]} itinerary...`
                  : 'Planning your trip...'}
              </span>
            </div>
          </div>
        )}

        {savedTripId && (
          <div className='p-3 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-800 dark:text-emerald-300 flex items-center justify-between gap-2 flex-wrap'>
            <div className='flex items-center gap-1.5'>
              <CheckCircle2 className='w-4 h-4 text-emerald-600 shrink-0' />
              <span>Trip saved to your account!</span>
            </div>
            <div className='flex items-center gap-2'>
              <Button
                type='button'
                onClick={() => setIsShareModalOpen(true)}
                size='sm'
                variant='outline'
                className='h-7 text-xs flex items-center gap-1 bg-white dark:bg-background border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 cursor-pointer shadow-2xs'
              >
                <Share2 className='w-3.5 h-3.5 text-emerald-600' />
                <span>Share Trip</span>
              </Button>
              <Link
                href='/my-trips'
                className='underline font-semibold hover:text-emerald-900 dark:hover:text-emerald-100 shrink-0'
              >
                View in My Trips
              </Link>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </section>

      {/* Input section */}
      <section className='p-3 border-t bg-background'>
        <div className='border rounded-xl p-2 relative focus-within:ring-1 focus-within:ring-ring'>
          <Textarea
            placeholder='E.g., I want to visit Tokyo for 7 days with my partner on a moderate budget...'
            className='w-full min-h-[70px] max-h-32 bg-transparent border-none focus-visible:ring-0 resize-none text-sm pr-12 disabled:opacity-50'
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
          <Button
            size='icon'
            className='absolute bottom-2.5 right-2.5 h-8 w-8 rounded-lg'
            onClick={() => onSend()}
            disabled={!input.trim() || loading}
          >
            {loading ? <Loader2 className='h-4 w-4 animate-spin' /> : <Send className='h-4 w-4' />}
          </Button>
        </div>
      </section>

      {savedTripId && (
        <ShareTripModal
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
          tripId={savedTripId}
        />
      )}
    </div>
  );
}

export default ChatBox;