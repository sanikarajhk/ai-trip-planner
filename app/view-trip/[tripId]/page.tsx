"use client";

import React, { use, useState } from 'react';
import { useQuery } from 'convex/react';
import { useUser } from '@clerk/nextjs';
import { api } from '@/convex/_generated/api';
import { Id } from '@/convex/_generated/dataModel';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Itinerary from '@/app/create-new-trip/_components/Itinerary';
import SuggestionsPanel from '@/app/create-new-trip/_components/SuggestionsPanel';
import GlobalMap from '@/app/create-new-trip/_components/GlobalMap';
import ShareTripModal from '@/components/ShareTripModal';
import {
  Calendar,
  Wallet,
  Users,
  Compass,
  Hotel,
  ArrowLeft,
  Loader2,
  Sparkles,
  Share2,
  Users2,
  DollarSign,
} from 'lucide-react';
import TripPricingPanel from '../_components/TripPricingPanel';

export default function ViewTripPage({ params }: { params: Promise<{ tripId: string }> }) {
  const { tripId } = use(params);
  const { user, isLoaded } = useUser();
  const trip = useQuery(
    api.trips.getTripById,
    user ? { tripId: tripId as Id<'TripsTable'>, userId: user.id } : 'skip'
  );
  const [tab, setTab] = useState<'itinerary' | 'suggestions' | 'map' | 'pricing'>('itinerary');
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  if (!isLoaded) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-6 text-center">
        <h1 className="text-2xl font-bold mb-2">Sign in to view this trip</h1>
        <p className="text-muted-foreground mb-6">Trip itineraries are private to your account.</p>
        <Link href="/my-trips">
          <Button>Go to My Trips</Button>
        </Link>
      </div>
    );
  }

  if (trip === undefined) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-6 text-center">
        <h1 className="text-2xl font-bold mb-2">Trip Not Found</h1>
        <p className="text-muted-foreground mb-6">
          This trip does not exist or you do not have permission to view it.
        </p>
        <Link href="/my-trips">
          <Button>Return to My Trips</Button>
        </Link>
      </div>
    );
  }

  const isOwner = Boolean(user?.id && trip?.userId && user.id === trip.userId);
  const isMember = Boolean(user?.id && Array.isArray(trip?.members) && trip.members.includes(user.id));
  const canEdit = Boolean(isOwner || isMember);
  const currentUserName =
    user?.fullName ||
    user?.firstName ||
    user?.username ||
    (user?.primaryEmailAddress?.emailAddress ? user.primaryEmailAddress.emailAddress.split('@')[0] : 'Traveler');
  const memberCount = trip.members?.length || 1;

  return (
    <div className="max-w-6xl mx-auto py-8 px-6 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <Link href="/my-trips">
          <Button variant="ghost" size="sm" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back to My Trips
          </Button>
        </Link>

        <div className="flex items-center gap-3">
          {!isOwner && (
            <div className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 font-medium border border-blue-500/20">
              <Users2 className="w-3.5 h-3.5" />
              <span>Shared with you {trip.ownerName ? `by ${trip.ownerName}` : ''}</span>
            </div>
          )}

          {isOwner && (
            <Button
              onClick={() => setIsShareModalOpen(true)}
              size="sm"
              className="flex items-center gap-2 shadow-xs"
            >
              <Share2 className="w-4 h-4" />
              <span>Share Trip</span>
            </Button>
          )}
        </div>
      </div>

      <div className="border rounded-2xl p-6 bg-card shadow-sm space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-primary text-sm font-semibold">
            <Sparkles className="w-4 h-4" />
            {trip.destination}
          </div>
          {isOwner ? (
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
                Owner
              </span>
              <Button
                onClick={() => setIsShareModalOpen(true)}
                size="sm"
                className="flex items-center gap-1.5 h-8 text-xs font-semibold shadow-xs"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Trip</span>
              </Button>
            </div>
          ) : (
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400">
              Collaborator
            </span>
          )}
        </div>

        <h1 className="text-3xl font-bold">{trip.tripTitle || `Trip to ${trip.destination}`}</h1>
        <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground pt-1">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-primary" />
            <span>{trip.duration}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Wallet className="w-4 h-4 text-primary" />
            <span>{trip.budget} Budget</span>
          </div>
          {trip.groupSize && (
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-primary" />
              <span>{trip.groupSize}</span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <Users2 className="w-4 h-4 text-primary" />
            <span>
              {memberCount} {memberCount === 1 ? 'member' : 'members'}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation tabs */}
      <div className="flex items-center gap-2 bg-muted/60 p-1.5 rounded-xl self-start">
        <button
          onClick={() => setTab('itinerary')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            tab === 'itinerary'
              ? 'bg-white shadow-sm text-primary font-semibold'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Calendar className="w-4 h-4" /> Itinerary
        </button>
        <button
          onClick={() => setTab('suggestions')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            tab === 'suggestions'
              ? 'bg-white shadow-sm text-primary font-semibold'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Hotel className="w-4 h-4" /> Stays & Places
        </button>
        <button
          onClick={() => setTab('map')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            tab === 'map'
              ? 'bg-white shadow-sm text-primary font-semibold'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Compass className="w-4 h-4" /> Map View
        </button>
        <button
          onClick={() => setTab('pricing')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            tab === 'pricing'
              ? 'bg-white shadow-sm text-primary font-semibold'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <DollarSign className="w-4 h-4" /> Pricing
        </button>
      </div>

      {/* Tab Content */}
      <div className="bg-card">
        {tab === 'itinerary' && (
          <Itinerary
            itinerary={trip.itinerary}
            onShare={isOwner ? () => setIsShareModalOpen(true) : undefined}
            tripId={trip._id}
            canEdit={canEdit}
            currentUserId={user?.id}
            currentUserName={currentUserName}
          />
        )}
        {tab === 'suggestions' && (
          <SuggestionsPanel
            destination={trip.destination}
            suggestions={{
              hotels: trip.hotels,
              places: trip.places,
            }}
          />
        )}
        {tab === 'map' && (
          <GlobalMap
            destination={trip.destination}
            coordinates={trip.coordinates as [number, number]}
          />
        )}
        {tab === 'pricing' && (
          <TripPricingPanel
            trip={trip}
            currentUserId={user?.id}
            canEdit={canEdit}
          />
        )}
      </div>

      {/* Reusable Share Trip Modal */}
      <ShareTripModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        tripId={trip._id}
        initialInviteCode={trip.inviteCode}
      />
    </div>
  );
}
