"use client";

import React, { use, useState } from "react";
import { useUser, SignInButton } from "@clerk/nextjs";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Plane,
  Calendar,
  Wallet,
  Users,
  Sparkles,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

export default function JoinTripPage({
  params,
}: {
  params: Promise<{ inviteCode: string }>;
}) {
  const { inviteCode } = use(params);
  const router = useRouter();
  const { user, isLoaded: userLoaded } = useUser();
  const [isJoining, setIsJoining] = useState(false);
  const [joinError, setJoinError] = useState<string | null>(null);

  const tripPreview = useQuery(api.trips.getTripByInviteCode, { inviteCode });
  const joinTripMutation = useMutation(api.trips.joinTrip);

  if (!userLoaded || tripPreview === undefined) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Loading trip invite...</p>
      </div>
    );
  }

  if (!tripPreview) {
    return (
      <div className="max-w-md mx-auto py-20 px-6 text-center space-y-4">
        <div className="w-14 h-14 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mx-auto">
          <AlertCircle className="w-7 h-7" />
        </div>
        <h1 className="text-2xl font-bold">Invalid Invite Link</h1>
        <p className="text-sm text-muted-foreground">
          This invite code is invalid or the trip may have been removed by its owner.
        </p>
        <Link href="/">
          <Button variant="outline" className="mt-2">
            Return to Home
          </Button>
        </Link>
      </div>
    );
  }

  const isOwner = user?.id === tripPreview.ownerId;
  const isAlreadyMember =
    Boolean(user?.id && tripPreview.members?.includes(user.id)) || isOwner;

  const handleJoin = async () => {
    if (!user) return;
    setIsJoining(true);
    setJoinError(null);
    try {
      const res = await joinTripMutation({
        inviteCode,
        userId: user.id,
      });
      if (res.success) {
        router.push(`/view-trip/${res.tripId}`);
      }
    } catch (err: unknown) {
      console.error("Failed to join trip:", err);
      const errMsg = err instanceof Error ? err.message : "Failed to join trip. Please try again.";
      setJoinError(errMsg);
      setIsJoining(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full bg-card border rounded-3xl p-8 shadow-lg space-y-6">
        {/* Header Icon */}
        <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto">
          <Sparkles className="w-8 h-8" />
        </div>

        {/* Title and Subtitle */}
        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-wider font-semibold text-primary px-3 py-1 bg-primary/10 rounded-full">
            Trip Invitation
          </span>
          <h1 className="text-3xl font-extrabold text-foreground pt-1">
            Join {tripPreview.destination} Trip?
          </h1>
          <p className="text-sm text-muted-foreground">
            Created by{" "}
            <span className="font-semibold text-foreground">
              {tripPreview.ownerName || "a fellow traveler"}
            </span>
          </p>
        </div>

        {/* Trip Card Preview */}
        <div className="bg-muted/40 border rounded-2xl p-5 space-y-3">
          <div className="font-semibold text-base text-foreground flex items-center gap-2">
            <Plane className="w-4 h-4 text-primary" />
            {tripPreview.tripTitle || `Trip to ${tripPreview.destination}`}
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs text-muted-foreground pt-2 border-t">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              <span>{tripPreview.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <Wallet className="w-4 h-4 text-primary" />
              <span>{tripPreview.budget} Budget</span>
            </div>
            <div className="flex items-center gap-2 col-span-2">
              <Users className="w-4 h-4 text-primary" />
              <span>
                {tripPreview.memberCount}{" "}
                {tripPreview.memberCount === 1 ? "member" : "members"} on this trip
              </span>
            </div>
          </div>
        </div>

        {joinError && (
          <div className="text-xs text-destructive bg-destructive/10 p-3 rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{joinError}</span>
          </div>
        )}

        {/* Action Button Area */}
        <div className="pt-2">
          {!user ? (
            <div className="space-y-3 text-center">
              <p className="text-xs text-muted-foreground">
                Sign in or create an account to join this trip and access the shared itinerary.
              </p>
              <SignInButton mode="modal">
                <Button className="w-full py-5 text-base font-semibold shadow-md">
                  Sign In to Join Trip
                </Button>
              </SignInButton>
            </div>
          ) : isAlreadyMember ? (
            <div className="space-y-3 text-center">
              <div className="flex items-center justify-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 py-2 px-3 rounded-xl">
                <CheckCircle2 className="w-4 h-4" />
                {isOwner
                  ? "You are the creator of this trip"
                  : "You are already a member of this trip"}
              </div>
              <Link href={`/view-trip/${tripPreview._id}`} className="block">
                <Button className="w-full py-5 text-base font-semibold flex items-center justify-center gap-2">
                  <span>View Trip Itinerary</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          ) : (
            <Button
              onClick={handleJoin}
              disabled={isJoining}
              className="w-full py-5 text-base font-semibold shadow-md flex items-center justify-center gap-2"
            >
              {isJoining ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Joining Trip...</span>
                </>
              ) : (
                <>
                  <span>Join Trip</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
