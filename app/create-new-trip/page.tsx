"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import ChatBox from './_components/ChatBox';
import GlobalMap from './_components/GlobalMap';
import Itinerary from './_components/Itinerary';
import SuggestionsPanel from './_components/SuggestionsPanel';
import { Button } from '@/components/ui/button';
import { Compass, CalendarDays, Hotel, Plane } from 'lucide-react';
import { useTrip } from '@/context/TripContext';

export type TripDetails = {
  source?: string;
  destination?: string;
  coordinates?: [number, number];
  duration?: string | number;
  startDate?: string;
  groupSize?: string;
  budget?: string;
  interests?: string[];
  itinerary?: any;
  suggestions?: {
    hotels?: Array<{ name: string; rating: number; address?: string; price?: string; highlight?: string }>;
    places?: Array<{ name: string; description: string; category?: string }>;
  };
};

function CreateNewTrip() {
  const [activeTab, setActiveTab] = useState<'map' | 'suggestions' | 'itinerary'>('map');
  const { activeTrip, updateActiveTrip } = useTrip();
  const [tripDetails, setTripDetails] = useState<TripDetails>(() => ({
    source: activeTrip?.source,
    destination: activeTrip?.destination,
    duration: activeTrip?.duration,
    startDate: activeTrip?.startDate,
    budget: activeTrip?.budget,
    groupSize: activeTrip?.groupSize,
    interests: activeTrip?.interests,
    coordinates: activeTrip?.coordinates,
  }));

  const getFlightsHref = () => {
    const params = new URLSearchParams();
    const src = tripDetails.source || activeTrip?.source;
    const dst = tripDetails.destination || activeTrip?.destination;
    const dt = tripDetails.startDate || activeTrip?.startDate;
    if (src && src.trim()) params.set('source', src.trim());
    if (dst && dst.trim()) params.set('destination', dst.trim());
    if (dt && dt.trim()) params.set('date', dt.trim());
    const query = params.toString();
    return query ? `/flights?${query}` : '/flights';
  };

  return (
    <div className='grid grid-cols-1 lg:grid-cols-5 gap-6 p-4 md:p-8 min-h-[calc(100vh-80px)]'>
      {/* Chat Column */}
      <div className='lg:col-span-2'>
        <ChatBox
          onTripDetailsUpdate={(details: Partial<TripDetails>) => {
            setTripDetails(prev => ({ ...prev, ...details }));
            updateActiveTrip({
              source: details.source,
              destination: details.destination,
              duration: details.duration,
              startDate: details.startDate,
              budget: details.budget,
              groupSize: details.groupSize,
              interests: details.interests,
              coordinates: details.coordinates,
            });
            if (details.itinerary) {
              setActiveTab('itinerary');
            } else if (details.destination || details.suggestions) {
              setActiveTab('suggestions');
            }
          }}
        />
      </div>

      {/* Right Map/Content Column */}
      <div className='lg:col-span-3 flex flex-col'>
        <div className='flex items-center justify-between gap-2 mb-3 flex-wrap'>
          <div className='flex items-center gap-2 bg-muted/60 p-1.5 rounded-xl self-start'>
            <button
              onClick={() => setActiveTab('map')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all ${
                activeTab === 'map'
                  ? 'bg-white shadow-sm text-primary font-semibold'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Compass className='w-4 h-4' /> Global Map
            </button>
            <button
              onClick={() => setActiveTab('suggestions')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all ${
                activeTab === 'suggestions'
                  ? 'bg-white shadow-sm text-primary font-semibold'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Hotel className='w-4 h-4' /> Stays & Places
            </button>
            <button
              onClick={() => setActiveTab('itinerary')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all ${
                activeTab === 'itinerary'
                  ? 'bg-white shadow-sm text-primary font-semibold'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <CalendarDays className='w-4 h-4' /> Itinerary
            </button>
          </div>

          <Link href={getFlightsHref()}>
            <Button variant='outline' size='sm' className='flex items-center gap-2 hover:border-primary hover:text-primary'>
              <Plane className='w-4 h-4 text-primary' /> Flights
            </Button>
          </Link>
        </div>

        <div className='flex-1'>
          {activeTab === 'map' && (
            <GlobalMap
              destination={tripDetails.destination}
              coordinates={tripDetails.coordinates}
            />
          )}
          {activeTab === 'suggestions' && (
            <SuggestionsPanel
              destination={tripDetails.destination}
              suggestions={tripDetails.suggestions}
            />
          )}
          {activeTab === 'itinerary' && (
            <Itinerary itinerary={tripDetails.itinerary} />
          )}
        </div>
      </div>
    </div>
  );
}

export default CreateNewTrip;