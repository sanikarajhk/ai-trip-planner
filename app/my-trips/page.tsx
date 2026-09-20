"use client";

import React, { useState } from 'react';
import { useUser, SignInButton } from '@clerk/nextjs';
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Plane, Calendar, Wallet, MapPin, ArrowRight, Sparkles, Loader2, Users2, Share2 } from 'lucide-react';
import ShareTripModal from '@/components/ShareTripModal';

export default function MyTripsPage() {
  const { user, isLoaded: userLoaded } = useUser();
  const trips = useQuery(api.trips.getUserTrips, user ? { userId: user.id } : 'skip');
  const [selectedShareTrip, setSelectedShareTrip] = useState<{ id: string; inviteCode?: string } | null>(null);

  if (!userLoaded) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-6 text-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Plane className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-3xl font-bold mb-2">Your Saved Trips</h1>
        <p className="text-muted-foreground mb-6">
          Please sign in with your account to view and manage your created trips.
        </p>
        <SignInButton mode="modal">
          <Button>Sign In to View Trips</Button>
        </SignInButton>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-10 px-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">My Trips</h1>
          <p className="text-sm text-muted-foreground mt-1">
            All your personalized AI-planned itineraries in one place
          </p>
        </div>
        <Link href="/create-new-trip">
          <Button className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" /> Plan New Trip
          </Button>
        </Link>
      </div>

      {trips === undefined ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-52 border rounded-2xl bg-muted/20 animate-pulse" />
          ))}
        </div>
      ) : trips.length === 0 ? (
        <div className="border border-dashed rounded-2xl py-16 px-6 text-center bg-card">
          <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plane className="w-7 h-7 text-primary" />
          </div>
          <h3 className="text-xl font-bold mb-1">No trips yet</h3>
          <p className="text-muted-foreground text-sm max-w-md mx-auto mb-6">
            Create your first trip and your plans will appear here.
          </p>
          <Link href="/create-new-trip">
            <Button>Create a Trip</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trips.map((trip) => (
            <div
              key={trip._id}
              className="border rounded-2xl bg-card overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                      <MapPin className="w-3 h-3" />
                      {trip.destination}
                    </span>
                    {trip.userId === user?.id ? (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                        Owner
                      </span>
                    ) : (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                        Shared
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-muted-foreground">
                    {new Date(trip.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <div>
                  <h2 className="text-xl font-bold line-clamp-1">
                    {trip.tripTitle || `Trip to ${trip.destination}`}
                  </h2>
                  {trip.userId !== user?.id && trip.ownerName && (
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      Created by <span className="font-medium text-foreground">{trip.ownerName}</span>
                    </p>
                  )}
                  {trip.itinerary && (
                    <div className="mt-1">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        <Sparkles className="w-3 h-3" /> Itinerary Generated
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground pt-1">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    <span>{trip.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Wallet className="w-3.5 h-3.5 text-primary" />
                    <span>{trip.budget} Budget</span>
                  </div>
                  {trip.groupSize && (
                    <div className="flex items-center gap-1">
                      <span>• {trip.groupSize}</span>
                    </div>
                  )}
                </div>

                {trip.interests && trip.interests.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {trip.interests.slice(0, 3).map((interest, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-muted text-muted-foreground font-medium"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-4 bg-muted/30 border-t flex items-center justify-between gap-2">
                {trip.userId === user?.id && (
                  <Button
                    onClick={() => setSelectedShareTrip({ id: trip._id, inviteCode: trip.inviteCode })}
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-1.5 shrink-0 hover:border-primary hover:text-primary cursor-pointer shadow-2xs"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Share</span>
                  </Button>
                )}
                <Link href={`/view-trip/${trip._id}`} className="flex-1">
                  <Button variant="default" size="sm" className="w-full flex items-center justify-center gap-1.5">
                    <span>View Trip</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedShareTrip && (
        <ShareTripModal
          isOpen={Boolean(selectedShareTrip)}
          onClose={() => setSelectedShareTrip(null)}
          tripId={selectedShareTrip.id}
          initialInviteCode={selectedShareTrip.inviteCode}
        />
      )}
    </div>
  );
}
