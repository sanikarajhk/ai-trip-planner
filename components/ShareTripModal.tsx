"use client";

import React, { useState, useEffect } from "react";
import { useMutation, useQuery } from "convex/react";
import { useUser } from "@clerk/nextjs";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { Button } from "@/components/ui/button";
import {
  Share2,
  Copy,
  Check,
  X,
  Loader2,
  Users,
  Link as LinkIcon,
} from "lucide-react";

interface ShareTripModalProps {
  isOpen: boolean;
  onClose: () => void;
  tripId: string;
  initialInviteCode?: string | null;
}

function getAppOrigin(): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return process.env.NEXT_PUBLIC_APP_URL.replace(/\/$/, "");
  }
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.NEXT_PUBLIC_VERCEL_URL) {
    const host = process.env.NEXT_PUBLIC_VERCEL_URL.replace(/\/$/, "");
    return host.startsWith("http") ? host : `https://${host}`;
  }
  if (process.env.VERCEL_URL) {
    const host = process.env.VERCEL_URL.replace(/\/$/, "");
    return host.startsWith("http") ? host : `https://${host}`;
  }
  return "";
}

export default function ShareTripModal({
  isOpen,
  onClose,
  tripId,
  initialInviteCode,
}: ShareTripModalProps) {
  const { user } = useUser();
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [inviteCode, setInviteCode] = useState<string | null>(initialInviteCode || null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [origin, setOrigin] = useState<string>("");

  useEffect(() => {
    setOrigin(getAppOrigin());
  }, []);

  const getOrCreateInviteCodeMutation = useMutation(api.trips.getOrCreateInviteCode);

  // Query live member count
  const tripPreview = useQuery(
    api.trips.getTripByInviteCode,
    inviteCode ? { inviteCode } : "skip"
  );

  useEffect(() => {
    if (initialInviteCode) {
      setInviteCode(initialInviteCode);
    }
  }, [initialInviteCode]);

  useEffect(() => {
    if (isOpen && !inviteCode && user?.id && tripId) {
      let isMounted = true;
      setIsGenerating(true);
      setError(null);
      getOrCreateInviteCodeMutation({
        tripId: tripId as Id<"TripsTable">,
        userId: user.id,
      })
        .then((code) => {
          if (isMounted) {
            setInviteCode(code);
            setIsGenerating(false);
          }
        })
        .catch((err) => {
          if (isMounted) {
            console.error("Failed to generate invite code:", err);
            setError(err instanceof Error ? err.message : "Failed to generate invite code.");
            setIsGenerating(false);
          }
        });
      return () => {
        isMounted = false;
      };
    }
  }, [isOpen, inviteCode, user?.id, tripId, getOrCreateInviteCodeMutation]);

  if (!isOpen) return null;

  const currentCode = inviteCode || initialInviteCode;
  const effectiveOrigin =
    origin ||
    (typeof window !== "undefined" && window.location?.origin
      ? window.location.origin
      : getAppOrigin());

  const shareUrl = currentCode
    ? effectiveOrigin
      ? `${effectiveOrigin.replace(/\/$/, "")}/join/${currentCode}`
      : `/join/${currentCode}`
    : "";

  const handleCopyLink = () => {
    const activeOrigin =
      (typeof window !== "undefined" && window.location?.origin) ||
      effectiveOrigin;
    const urlToCopy = currentCode
      ? activeOrigin
        ? `${activeOrigin.replace(/\/$/, "")}/join/${currentCode}`
        : shareUrl
      : "";

    if (!urlToCopy) return;
    navigator.clipboard.writeText(urlToCopy);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyCode = () => {
    if (!currentCode) return;
    navigator.clipboard.writeText(currentCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const memberCount = tripPreview?.memberCount || 1;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-card border rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg leading-tight">Share Trip</h3>
              <p className="text-xs text-muted-foreground">Invite friends & family to this trip</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground p-1.5 rounded-lg hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isGenerating ? (
          <div className="py-8 flex flex-col items-center justify-center gap-2 text-muted-foreground">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
            <span className="text-xs">Generating unique invite link...</span>
          </div>
        ) : error ? (
          <div className="text-xs text-destructive bg-destructive/10 p-3 rounded-xl">
            {error}
          </div>
        ) : (
          <div className="space-y-4">
            {/* Invite Link */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Invite Link
              </label>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-muted/60 border rounded-xl px-3 py-2 text-xs font-mono truncate text-foreground select-all">
                  {shareUrl || "Generating link..."}
                </div>
                <Button
                  onClick={handleCopyLink}
                  size="sm"
                  variant="default"
                  className="shrink-0 flex items-center gap-1.5"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-300" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Link</span>
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* Invite Code & Member Count */}
            {currentCode && (
              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 bg-muted/40 border rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider block">
                      Invite Code
                    </span>
                    <span className="font-mono font-extrabold text-base tracking-widest text-primary">
                      {currentCode}
                    </span>
                  </div>
                  <Button
                    onClick={handleCopyCode}
                    size="sm"
                    variant="ghost"
                    className="text-xs h-7 px-2 flex items-center gap-1 text-muted-foreground hover:text-foreground"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </Button>
                </div>

                <div className="p-3 bg-muted/40 border rounded-xl flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider block">
                      Members
                    </span>
                    <span className="text-sm font-semibold text-foreground">
                      {memberCount} {memberCount === 1 ? "member" : "members"}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="text-xs text-muted-foreground bg-primary/5 border border-primary/10 rounded-xl p-3 space-y-1">
              <p className="font-medium text-foreground flex items-center gap-1.5">
                <LinkIcon className="w-3.5 h-3.5 text-primary" /> How it works:
              </p>
              <p>
                Anyone with this link can view this trip itinerary and join as a collaborator.
                You remain the owner.
              </p>
            </div>
          </div>
        )}

        <div className="pt-2 flex justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={onClose}
            className="w-full"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
