"use client";

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import {
  RefreshCw,
  Hotel,
  Utensils,
  Compass,
  Car,
  Plane,
  Wallet,
  Info,
  Sparkles,
  Calendar,
  Users,
  CheckCircle2,
  ExternalLink,
  ArrowRight,
  TrendingUp,
  IndianRupee,
  Receipt,
  Ticket,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { Id } from '@/convex/_generated/dataModel';
import { useTrip } from '@/context/TripContext';
import {
  getDestinationPricing,
  calculateTripCostBreakdown,
  countItineraryActivities,
  parseGroupSizeToCount,
  formatINR,
  TripCostBreakdown,
} from '@/lib/pricingData';

interface TripPricingPanelProps {
  trip: {
    _id: Id<'TripsTable'>;
    destination: string;
    duration: string;
    budget: string;
    groupSize?: string;
    itinerary?: any;
    hotels?: any;
    places?: any;
    pricing?: any;
    source?: string;
    origin?: string;
    tripTitle?: string;
    coordinates?: any;
  };
  currentUserId?: string;
  canEdit?: boolean;
}

export default function TripPricingPanel({
  trip,
  currentUserId,
  canEdit = false,
}: TripPricingPanelProps) {
  const { activeTrip } = useTrip();
  const updateTripPricingMutation = useMutation(api.trips.updateTripPricing);
  const [isRecalculating, setIsRecalculating] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Extract origin from trip fields, itinerary, tripTitle, activeTrip context, or fallback
  const origin = useMemo(() => {
    if ((trip as any).source) return (trip as any).source;
    if ((trip as any).origin) return (trip as any).origin;
    if (trip.itinerary?.source) return trip.itinerary.source;
    if (trip.itinerary?.origin) return trip.itinerary.origin;
    if (trip.tripTitle) {
      const fromMatch = trip.tripTitle.match(/(?:from)\s+([a-zA-Z\s]+?)\s+(?:to)\s+([a-zA-Z\s]+?)(?:\s+for|\s+on|\s*[-–|]|$)/i);
      if (fromMatch) return fromMatch[1].trim();
      const toMatch = trip.tripTitle.match(/^([a-zA-Z\s]+?)\s+(?:to)\s+([a-zA-Z\s]+?)(?:\s+for|\s+on|\s*[-–|]|$)/i);
      if (toMatch) return toMatch[1].trim();
    }
    return activeTrip?.source || 'Bengaluru';
  }, [trip, activeTrip?.source]);

  // Pricing guide data for destination
  const pricingData = useMemo(() => {
    return getDestinationPricing(trip.destination, origin);
  }, [trip.destination, origin]);

  // Current live activity count from reactive itinerary
  const currentItineraryStats = useMemo(() => {
    return countItineraryActivities(trip.itinerary);
  }, [trip.itinerary]);

  // State for calculated breakdown (ensuring currency is INR and calibrated with realistic formulas and correct traveler count)
  const [breakdown, setBreakdown] = useState<TripCostBreakdown>(() => {
    const expectedTravelers = parseGroupSizeToCount(trip.groupSize);
    if (
      trip.pricing &&
      typeof trip.pricing === 'object' &&
      trip.pricing.currency === 'INR' &&
      trip.pricing.grandTotal &&
      trip.pricing.stayFormula &&
      trip.pricing.travelers === expectedTravelers &&
      trip.pricing.flightsApplicable !== undefined
    ) {
      return trip.pricing as TripCostBreakdown;
    }
    return calculateTripCostBreakdown(pricingData, trip.duration, trip.budget, {
      itinerary: trip.itinerary,
      groupSize: trip.groupSize,
      hotels: trip.hotels,
      origin,
      destination: trip.destination,
      tripTitle: trip.tripTitle,
      coordinates: trip.coordinates as [number, number],
    });
  });

  // Sync if another member updates trip.pricing in Convex
  useEffect(() => {
    const expectedTravelers = parseGroupSizeToCount(trip.groupSize);
    if (
      trip.pricing &&
      typeof trip.pricing === 'object' &&
      trip.pricing.currency === 'INR' &&
      trip.pricing.grandTotal &&
      trip.pricing.stayFormula &&
      trip.pricing.travelers === expectedTravelers &&
      trip.pricing.flightsApplicable !== undefined
    ) {
      setBreakdown(trip.pricing as TripCostBreakdown);
    }
  }, [trip.pricing, trip.groupSize]);

  // Check if itinerary activities changed compared to when pricing was calculated
  const hasItineraryChanged =
    breakdown.activitiesCount !== undefined &&
    breakdown.activitiesCount !== currentItineraryStats.total;

  // Handle recalculate
  const handleRecalculate = async () => {
    setIsRecalculating(true);
    setSuccessMsg(null);
    try {
      const fresh = calculateTripCostBreakdown(pricingData, trip.duration, trip.budget, {
        itinerary: trip.itinerary,
        groupSize: trip.groupSize,
        hotels: trip.hotels,
        origin,
        destination: trip.destination,
        tripTitle: trip.tripTitle,
        coordinates: trip.coordinates as [number, number],
      });
      setBreakdown(fresh);

      if (canEdit && currentUserId && trip._id) {
        await updateTripPricingMutation({
          tripId: trip._id,
          userId: currentUserId,
          pricing: fresh,
        });
        setSuccessMsg('Pricing updated and synchronized in Indian Rupees (₹) with latest shared itinerary.');
      } else {
        setSuccessMsg('Pricing recalculated based on current shared itinerary.');
      }
      setTimeout(() => setSuccessMsg(null), 3500);
    } catch (err) {
      console.error('Failed to recalculate pricing:', err);
    } finally {
      setIsRecalculating(false);
    }
  };

  const travelers = breakdown.travelers || 1;
  const days = breakdown.days || 1;
  const tier = breakdown.selectedTier || 'moderate';
  const perPerson = breakdown.perPersonTotal || Math.round(breakdown.grandTotal / travelers);

  return (
    <div className='w-full rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm space-y-8 animate-in fade-in'>
      {/* Header & Controls */}
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6'>
        <div className='space-y-1.5'>
          <div className='flex items-center gap-2 flex-wrap'>
            <span className='inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary'>
              <IndianRupee className='w-3.5 h-3.5' /> Estimated Trip Budget (INR)
            </span>
            <span className='inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground'>
              <Calendar className='w-3 h-3' /> {days} {days === 1 ? 'Day' : 'Days'}
            </span>
            <span className='inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground capitalize'>
              <Wallet className='w-3 h-3' /> {trip.budget || 'Moderate'} Tier
            </span>
            <span className='inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground'>
              <Users className='w-3 h-3' /> {breakdown.travelersText || `${travelers} Travelers`}
            </span>
          </div>
          <h2 className='text-2xl md:text-3xl font-bold tracking-tight'>
            Trip Pricing Breakdown: {trip.destination}
          </h2>
          <p className='text-sm text-muted-foreground max-w-2xl'>
            Realistic estimated travel expenses in Indian Rupees (₹), computed from your destination index, group size, and current shared itinerary.
          </p>
        </div>

        {/* Recalculate Button */}
        <div className='flex items-center gap-3 shrink-0'>
          <Button
            type='button'
            onClick={handleRecalculate}
            disabled={isRecalculating}
            size='sm'
            className='flex items-center gap-2 shadow-xs cursor-pointer'
          >
            <RefreshCw className={`w-4 h-4 ${isRecalculating ? 'animate-spin' : ''}`} />
            <span>{isRecalculating ? 'Calculating...' : 'Recalculate Pricing'}</span>
          </Button>
        </div>
      </div>

      {/* Success Notification */}
      {successMsg && (
        <div className='p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2 animate-in fade-in'>
          <CheckCircle2 className='w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0' />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Itinerary Changed Alert */}
      {hasItineraryChanged && (
        <div className='p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-900 dark:text-blue-300 flex items-center justify-between gap-3 flex-wrap'>
          <div className='flex items-center gap-2'>
            <Info className='w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0' />
            <span>
              Shared itinerary updated: currently <strong>{currentItineraryStats.total} activities</strong> scheduled (pricing was calculated for {breakdown.activitiesCount || 0}).
            </span>
          </div>
          <Button
            type='button'
            onClick={handleRecalculate}
            disabled={isRecalculating}
            size='sm'
            variant='outline'
            className='h-7 text-xs border-blue-500/30 text-blue-700 dark:text-blue-300 hover:bg-blue-500/20'
          >
            Update Pricing Now
          </Button>
        </div>
      )}

      {/* Total Estimated Cost Banner */}
      <div className='rounded-2xl border bg-muted/20 p-6 md:p-8 space-y-6'>
        <div className='flex flex-col md:flex-row md:items-center justify-between gap-6'>
          <div className='space-y-1.5'>
            <div className='flex items-center gap-2 mb-1'>
              <span className='text-xs font-semibold uppercase tracking-wider text-muted-foreground'>
                Total Estimated Cost
              </span>
              <span className='px-2 py-0.5 rounded-md text-[11px] font-semibold bg-primary/10 text-primary border border-primary/20'>
                Estimated
              </span>
            </div>
            <div className='text-4xl md:text-5xl font-extrabold text-primary flex items-baseline gap-1'>
              <span>₹{formatINR(breakdown.grandTotal)}</span>
            </div>
            <div className='flex items-center gap-3 pt-1 text-sm'>
              <span className='font-semibold text-foreground'>
                ₹{formatINR(perPerson)} / person
              </span>
              <span className='text-muted-foreground'>•</span>
              <span className='text-muted-foreground'>
                ~₹{formatINR(breakdown.dailyTotal)} / day ground expenses for {travelers} {travelers === 1 ? 'traveler' : 'travelers'} ({days} {days === 1 ? 'day' : 'days'})
              </span>
            </div>
            {breakdown.flightsApplicable !== false && breakdown.flightsAvailable ? (
              <p className='text-xs text-muted-foreground'>
                Includes estimated round-trip airfare: ~₹{formatINR(breakdown.flightEstimate)} ({breakdown.flightRangeText} per ticket)
              </p>
            ) : (
              <p className='text-xs text-muted-foreground'>
                {breakdown.travelModeLabel
                  ? `${breakdown.travelModeLabel} (~${breakdown.distanceKm || 120} km) — airfare is not applicable for this route.`
                  : 'Ground travel route — round-trip airfare is not applicable.'}
              </p>
            )}
          </div>

          <div className='flex flex-col items-start md:items-end justify-center gap-1.5 bg-background/80 border p-4 rounded-xl text-xs md:text-right shadow-xs'>
            <span className='font-semibold text-foreground flex items-center gap-1'>
              <TrendingUp className='w-3.5 h-3.5 text-primary' /> Currency: Indian Rupee (INR)
            </span>
            <span className='text-muted-foreground'>
              Destination: {pricingData.name} ({pricingData.country})
            </span>
            {breakdown.origin && (
              <span className='text-muted-foreground'>
                Route: {breakdown.origin} → {pricingData.name} ({breakdown.travelModeLabel || 'Direct'})
              </span>
            )}
            <span className='text-muted-foreground'>
              Shared Itinerary Activities: {breakdown.activitiesCount || 0} scheduled
            </span>
          </div>
        </div>

        {/* Structured Estimated Trip Budget Table (Matches Requirement 12) */}
        <div className='border rounded-xl bg-background overflow-hidden shadow-2xs'>
          <div className='px-4 py-3 bg-muted/50 border-b flex items-center justify-between'>
            <span className='text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-1.5'>
              <Receipt className='w-3.5 h-3.5 text-primary' /> Estimated Trip Budget Breakdown
            </span>
            <span className='text-[11px] text-muted-foreground'>Amounts in Indian Rupees (₹)</span>
          </div>
          <div className='divide-y divide-border text-xs'>
            {/* Flights */}
            <div className='flex items-center justify-between px-4 py-2.5 hover:bg-muted/20 transition-colors'>
              <div className='flex items-center gap-2'>
                <Plane className='w-3.5 h-3.5 text-indigo-500' />
                <div>
                  <span className='font-medium text-foreground'>Flights / Airfare</span>
                  {breakdown.flightFormula && (
                    <span className='text-[10px] text-muted-foreground block'>{breakdown.flightFormula}</span>
                  )}
                </div>
              </div>
              <div className='flex items-center gap-2.5'>
                <span className='font-semibold text-foreground'>
                  {breakdown.flightsApplicable !== false && breakdown.flightsAvailable
                    ? `₹${formatINR(breakdown.flightEstimate)}`
                    : '₹0'}
                </span>
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    breakdown.flightsApplicable === false
                      ? 'bg-muted text-muted-foreground'
                      : breakdown.flightsAvailable
                      ? 'bg-primary/10 text-primary'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {breakdown.flightsApplicable === false
                    ? 'Not applicable for this trip'
                    : breakdown.flightsAvailable
                    ? 'Estimated'
                    : 'Price unavailable'}
                </span>
              </div>
            </div>

            {/* Accommodation */}
            <div className='flex items-center justify-between px-4 py-2.5 hover:bg-muted/20 transition-colors'>
              <div className='flex items-center gap-2'>
                <Hotel className='w-3.5 h-3.5 text-blue-500' />
                <div>
                  <span className='font-medium text-foreground'>Accommodation / Stays</span>
                  {breakdown.stayFormula && (
                    <span className='text-[10px] text-muted-foreground block'>{breakdown.stayFormula}</span>
                  )}
                </div>
              </div>
              <div className='flex items-center gap-2.5'>
                <span className='font-semibold text-foreground'>
                  ₹{formatINR(breakdown.stayTotal)}
                </span>
                <span className='text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary'>
                  Estimated
                </span>
              </div>
            </div>

            {/* Food */}
            <div className='flex items-center justify-between px-4 py-2.5 hover:bg-muted/20 transition-colors'>
              <div className='flex items-center gap-2'>
                <Utensils className='w-3.5 h-3.5 text-emerald-500' />
                <div>
                  <span className='font-medium text-foreground'>Food & Dining</span>
                  {breakdown.foodFormula && (
                    <span className='text-[10px] text-muted-foreground block'>{breakdown.foodFormula}</span>
                  )}
                </div>
              </div>
              <div className='flex items-center gap-2.5'>
                <span className='font-semibold text-foreground'>
                  ₹{formatINR(breakdown.foodTotal)}
                </span>
                <span className='text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary'>
                  Estimated
                </span>
              </div>
            </div>

            {/* Activities */}
            <div className='flex items-center justify-between px-4 py-2.5 hover:bg-muted/20 transition-colors'>
              <div className='flex items-center gap-2'>
                <Compass className='w-3.5 h-3.5 text-purple-500' />
                <div>
                  <span className='font-medium text-foreground'>Activities & Sights</span>
                  {breakdown.activitiesFormula && (
                    <span className='text-[10px] text-muted-foreground block'>{breakdown.activitiesFormula}</span>
                  )}
                </div>
              </div>
              <div className='flex items-center gap-2.5'>
                <span className='font-semibold text-foreground'>
                  ₹{formatINR(breakdown.activitiesTotal)}
                </span>
                <span className='text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary'>
                  Estimated
                </span>
              </div>
            </div>

            {/* Local Transportation */}
            <div className='flex items-center justify-between px-4 py-2.5 hover:bg-muted/20 transition-colors'>
              <div className='flex items-center gap-2'>
                <Car className='w-3.5 h-3.5 text-orange-500' />
                <div>
                  <span className='font-medium text-foreground'>Local Transportation</span>
                  {breakdown.transportFormula && (
                    <span className='text-[10px] text-muted-foreground block'>{breakdown.transportFormula}</span>
                  )}
                </div>
              </div>
              <div className='flex items-center gap-2.5'>
                <span className='font-semibold text-foreground'>
                  ₹{formatINR(breakdown.transportTotal)}
                </span>
                <span className='text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary'>
                  Estimated
                </span>
              </div>
            </div>

            {/* Other / Contingency */}
            <div className='flex items-center justify-between px-4 py-2.5 hover:bg-muted/20 transition-colors'>
              <div className='flex items-center gap-2'>
                <Wallet className='w-3.5 h-3.5 text-rose-500' />
                <div>
                  <span className='font-medium text-foreground'>Other / Contingency (~5%)</span>
                  {breakdown.contingencyFormula && (
                    <span className='text-[10px] text-muted-foreground block'>{breakdown.contingencyFormula}</span>
                  )}
                </div>
              </div>
              <div className='flex items-center gap-2.5'>
                <span className='font-semibold text-foreground'>
                  ₹{formatINR(breakdown.otherTotal)}
                </span>
                <span className='text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary'>
                  Estimated
                </span>
              </div>
            </div>

            {/* Total Row */}
            <div className='flex items-center justify-between px-4 py-3 bg-muted/40 font-bold'>
              <span className='text-foreground text-sm'>Total Estimated Cost</span>
              <span className='text-primary text-base font-extrabold'>
                ₹{formatINR(breakdown.grandTotal)}
              </span>
            </div>

            {/* Per Person Row */}
            <div className='flex items-center justify-between px-4 py-2.5 bg-primary/5 font-semibold text-primary'>
              <span className='text-xs'>Per Person Cost ({travelers} {travelers === 1 ? 'traveler' : 'travelers'})</span>
              <span className='text-sm font-bold'>
                ₹{formatINR(perPerson)} / person
              </span>
            </div>
          </div>
        </div>

        {/* Disclaimer Note */}
        <div className='p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5'>
          <Info className='w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5' />
          <div>
            <strong>Disclaimer:</strong> Prices are estimates in Indian Rupees (₹) and may vary based on availability, travel season, dates, and booking time.
          </div>
        </div>
      </div>

      {/* Category Breakdown Cards */}
      <div className='space-y-4'>
        <div className='flex items-center justify-between'>
          <h3 className='font-bold text-lg flex items-center gap-2'>
            <TrendingUp className='w-5 h-5 text-primary' /> Detailed Category Breakdown
          </h3>
          <span className='text-xs text-muted-foreground'>All figures in Indian Rupees (₹)</span>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          {/* Accommodation */}
          <div className='rounded-xl border bg-background p-5 space-y-3'>
            <div className='flex items-start justify-between gap-2'>
              <div className='flex items-center gap-2.5'>
                <div className='w-9 h-9 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0'>
                  <Hotel className='w-4 h-4' />
                </div>
                <div>
                  <h4 className='font-semibold text-sm'>Accommodation / Stays</h4>
                  <p className='text-xs text-muted-foreground'>
                    {breakdown.stayFormula || `~₹${formatINR(breakdown.stayNightly || 0)}/night × ${breakdown.nightsCount || (days > 1 ? days - 1 : 1)} nights (${breakdown.roomsCount || 1} rooms)`}
                  </p>
                </div>
              </div>
              <div className='text-right shrink-0'>
                <div className='font-bold text-base text-foreground'>
                  ₹{formatINR(breakdown.stayTotal)}
                </div>
                <span className='text-[10px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground'>
                  Estimated
                </span>
              </div>
            </div>

            <p className='text-xs text-muted-foreground leading-relaxed'>
              {pricingData.accommodation[tier].description}
            </p>

            {/* Recommended hotels if available */}
            {Array.isArray(trip.hotels) && trip.hotels.length > 0 && (
              <div className='pt-2 border-t space-y-1.5'>
                <span className='text-[11px] font-medium text-foreground'>Recommended in Itinerary:</span>
                <div className='flex flex-wrap gap-1.5'>
                  {trip.hotels.slice(0, 3).map((h: any, hIdx: number) => (
                    <span
                      key={hIdx}
                      className='text-[11px] px-2 py-0.5 rounded-md bg-muted text-muted-foreground'
                    >
                      {h?.name || 'Hotel'} {h?.rating ? `★${h.rating}` : ''}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Food & Dining */}
          <div className='rounded-xl border bg-background p-5 space-y-3'>
            <div className='flex items-start justify-between gap-2'>
              <div className='flex items-center gap-2.5'>
                <div className='w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0'>
                  <Utensils className='w-4 h-4' />
                </div>
                <div>
                  <h4 className='font-semibold text-sm'>Food & Dining</h4>
                  <p className='text-xs text-muted-foreground'>
                    {breakdown.foodFormula || `~₹${formatINR(breakdown.foodDaily || 0)}/day per traveler × ${days} days (${travelers} travelers)`}
                  </p>
                </div>
              </div>
              <div className='text-right shrink-0'>
                <div className='font-bold text-base text-foreground'>
                  ₹{formatINR(breakdown.foodTotal)}
                </div>
                <span className='text-[10px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground'>
                  Estimated
                </span>
              </div>
            </div>

            <p className='text-xs text-muted-foreground leading-relaxed'>
              {pricingData.food[tier].description}
            </p>
          </div>

          {/* Activities & Sights */}
          <div className='rounded-xl border bg-background p-5 space-y-3 md:col-span-2'>
            <div className='flex items-start justify-between gap-2'>
              <div className='flex items-center gap-2.5'>
                <div className='w-9 h-9 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0'>
                  <Compass className='w-4 h-4' />
                </div>
                <div>
                  <h4 className='font-semibold text-sm'>Activities & Sightseeing</h4>
                  <p className='text-xs text-muted-foreground'>
                    {breakdown.activitiesFormula || (breakdown.activitiesCount && breakdown.activitiesCount > 0
                      ? `${breakdown.activitiesCount} scheduled activities (~₹${formatINR(breakdown.perActivityAvg || 0)}/activity avg)`
                      : `Baseline activities for ${days} days`)}
                  </p>
                </div>
              </div>
              <div className='text-right shrink-0'>
                <div className='font-bold text-base text-foreground'>
                  ₹{formatINR(breakdown.activitiesTotal)}
                </div>
                <span className='text-[10px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground'>
                  Estimated
                </span>
              </div>
            </div>

            <p className='text-xs text-muted-foreground leading-relaxed'>
              {pricingData.activities[tier].description}
            </p>

            {/* Itemized Activity Breakdown List */}
            {breakdown.activitiesList && breakdown.activitiesList.length > 0 ? (
              <div className='pt-3 border-t space-y-2'>
                <div className='flex items-center justify-between text-[11px] font-semibold text-foreground'>
                  <span className='flex items-center gap-1.5'>
                    <Ticket className='w-3.5 h-3.5 text-purple-500' /> Itemized Activities from Shared Itinerary
                  </span>
                  <span className='text-muted-foreground'>{breakdown.activitiesList.length} total</span>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1'>
                  {breakdown.activitiesList.map((item, idx) => (
                    <div
                      key={idx}
                      className='flex items-center justify-between gap-2 p-2 rounded-lg bg-muted/40 border text-xs'
                    >
                      <div className='truncate flex-1'>
                        <span className='font-medium text-foreground block truncate'>
                          {item.name}
                        </span>
                        <span className='text-[10px] text-muted-foreground'>
                          {item.source}
                        </span>
                      </div>
                      <div className='text-right shrink-0'>
                        {item.isFree ? (
                          <span className='inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'>
                            Free Attraction
                          </span>
                        ) : (
                          <div>
                            <span className='font-bold text-foreground block'>
                              ₹{formatINR(item.totalCost)}
                            </span>
                            {travelers > 1 && (
                              <span className='text-[10px] text-muted-foreground'>
                                (₹{formatINR(item.costPerPerson)}/p)
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : breakdown.activitiesByDay && breakdown.activitiesByDay.length > 0 ? (
              <div className='pt-2 border-t space-y-1.5'>
                <div className='flex items-center justify-between text-[11px] font-medium text-foreground'>
                  <span>Activities from Shared Itinerary:</span>
                  <span className='text-muted-foreground'>{breakdown.activitiesCount} total</span>
                </div>
                <div className='space-y-1 max-h-32 overflow-y-auto pr-1'>
                  {breakdown.activitiesByDay.map((d, dIdx) => (
                    <div key={dIdx} className='text-xs flex items-center justify-between text-muted-foreground'>
                      <span>Day {d.day}:</span>
                      <span className='font-medium text-foreground'>
                        {d.count} {d.count === 1 ? 'activity' : 'activities'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {/* Local Transportation */}
          <div className='rounded-xl border bg-background p-5 space-y-3'>
            <div className='flex items-start justify-between gap-2'>
              <div className='flex items-center gap-2.5'>
                <div className='w-9 h-9 rounded-lg bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0'>
                  <Car className='w-4 h-4' />
                </div>
                <div>
                  <h4 className='font-semibold text-sm'>Transportation (Local)</h4>
                  <p className='text-xs text-muted-foreground'>
                    {breakdown.transportFormula || `~₹${formatINR(breakdown.transportDaily || 0)}/day per traveler × ${days} days`}
                  </p>
                </div>
              </div>
              <div className='text-right shrink-0'>
                <div className='font-bold text-base text-foreground'>
                  ₹{formatINR(breakdown.transportTotal)}
                </div>
                <span className='text-[10px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground'>
                  Estimated
                </span>
              </div>
            </div>

            <p className='text-xs text-muted-foreground leading-relaxed'>
              {pricingData.transportation[tier].description}
            </p>
          </div>

          {/* Flights */}
          <div className='rounded-xl border bg-background p-5 space-y-3'>
            <div className='flex items-start justify-between gap-2'>
              <div className='flex items-center gap-2.5'>
                <div className='w-9 h-9 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0'>
                  <Plane className='w-4 h-4' />
                </div>
                <div>
                  <h4 className='font-semibold text-sm'>Flights / Airfare</h4>
                  <p className='text-xs text-muted-foreground'>
                    {breakdown.flightFormula || (breakdown.flightsAvailable
                      ? `${breakdown.flightRangeText} per round-trip ticket`
                      : 'Live airfare API required for exact routes')}
                  </p>
                </div>
              </div>
              <div className='text-right shrink-0'>
                <div className='font-bold text-base text-foreground'>
                  {breakdown.flightsAvailable ? `₹${formatINR(breakdown.flightEstimate)}` : '—'}
                </div>
                <span className='text-[10px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground'>
                  {breakdown.flightsAvailable ? 'Estimated' : 'Price unavailable'}
                </span>
              </div>
            </div>

            <p className='text-xs text-muted-foreground leading-relaxed'>
              {pricingData.flightRange.description}
            </p>

            <div className='pt-2 border-t flex items-center justify-between'>
              <span className='text-xs text-muted-foreground'>Need current live flight options?</span>
              <Link href={`/flights?destination=${encodeURIComponent(trip.destination)}`}>
                <Button variant='outline' size='sm' className='h-7 text-xs flex items-center gap-1 cursor-pointer'>
                  <Plane className='w-3 h-3 text-primary' /> Search Flights
                </Button>
              </Link>
            </div>
          </div>

          {/* Other / Incidentals */}
          <div className='rounded-xl border bg-background p-5 space-y-3 md:col-span-2'>
            <div className='flex items-start justify-between gap-2'>
              <div className='flex items-center gap-2.5'>
                <div className='w-9 h-9 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0'>
                  <Wallet className='w-4 h-4' />
                </div>
                <div>
                  <h4 className='font-semibold text-sm'>Other / Contingency Buffer</h4>
                  <p className='text-xs text-muted-foreground'>
                    {breakdown.contingencyFormula || '~5% buffer on ground expenses for incidental purchases'}
                  </p>
                </div>
              </div>
              <div className='text-right shrink-0'>
                <div className='font-bold text-base text-foreground'>
                  ₹{formatINR(breakdown.otherTotal)}
                </div>
                <span className='text-[10px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground'>
                  Estimated
                </span>
              </div>
            </div>

            <p className='text-xs text-muted-foreground leading-relaxed'>
              Covers miscellaneous travel expenses such as city tourist taxes, local SIM cards / mobile data, transit cards, tips, and personal emergency buffers.
            </p>
          </div>
        </div>
      </div>

      {/* Style Comparison (Budget vs Moderate vs Luxury) */}
      <div className='space-y-4 pt-4 border-t'>
        <div className='flex items-center justify-between flex-wrap gap-2'>
          <div>
            <h3 className='font-bold text-lg'>Travel Style Comparison for {pricingData.name}</h3>
            <p className='text-xs text-muted-foreground'>
              Compare estimated total cost in Indian Rupees (₹) across different travel tiers for {days} days ({travelers} {travelers === 1 ? 'traveler' : 'travelers'}).
            </p>
          </div>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          {/* Budget */}
          <div
            className={`rounded-xl border p-5 space-y-3 transition-all ${
              tier === 'budget'
                ? 'border-primary bg-primary/5 shadow-xs ring-1 ring-primary/30'
                : 'bg-background'
            }`}
          >
            <div className='flex items-center justify-between'>
              <h4 className='font-bold text-sm'>Budget Style</h4>
              {tier === 'budget' && (
                <span className='text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary'>
                  Active Preference
                </span>
              )}
            </div>
            <div className='text-2xl font-bold text-foreground'>
              ~₹{formatINR(pricingData.dailyTotals.budget)}/day
            </div>
            <p className='text-xs text-muted-foreground'>
              ~₹{formatINR(pricingData.dailyTotals.budget * days * travelers + (breakdown.flightsAvailable ? Math.round((pricingData.flightRange.min + pricingData.flightRange.max) / 2) * travelers : 0))} total
            </p>
            <ul className='text-xs text-muted-foreground space-y-1 pt-2 border-t'>
              <li>• Stays: Hostels & budget guesthouses (~₹{formatINR(pricingData.accommodation.budget.nightly)}/nt)</li>
              <li>• Food: Street food & local markets (~₹{formatINR(pricingData.food.budget.daily)}/day)</li>
              <li>• Transit: Public metro & walking (~₹{formatINR(pricingData.transportation.budget.daily)}/day)</li>
            </ul>
          </div>

          {/* Moderate */}
          <div
            className={`rounded-xl border p-5 space-y-3 transition-all ${
              tier === 'moderate'
                ? 'border-primary bg-primary/5 shadow-xs ring-1 ring-primary/30'
                : 'bg-background'
            }`}
          >
            <div className='flex items-center justify-between'>
              <h4 className='font-bold text-sm'>Moderate Style</h4>
              {tier === 'moderate' && (
                <span className='text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary'>
                  Active Preference
                </span>
              )}
            </div>
            <div className='text-2xl font-bold text-foreground'>
              ~₹{formatINR(pricingData.dailyTotals.moderate)}/day
            </div>
            <p className='text-xs text-muted-foreground'>
              ~₹{formatINR(pricingData.dailyTotals.moderate * days * travelers + (breakdown.flightsAvailable ? Math.round((pricingData.flightRange.min + pricingData.flightRange.max) / 2) * travelers : 0))} total
            </p>
            <ul className='text-xs text-muted-foreground space-y-1 pt-2 border-t'>
              <li>• Stays: 3-4★ Boutique hotels (~₹{formatINR(pricingData.accommodation.moderate.nightly)}/nt)</li>
              <li>• Food: Local bistros & cafes (~₹{formatINR(pricingData.food.moderate.daily)}/day)</li>
              <li>• Transit: Transit passes & rideshare (~₹{formatINR(pricingData.transportation.moderate.daily)}/day)</li>
            </ul>
          </div>

          {/* Luxury */}
          <div
            className={`rounded-xl border p-5 space-y-3 transition-all ${
              tier === 'luxury'
                ? 'border-primary bg-primary/5 shadow-xs ring-1 ring-primary/30'
                : 'bg-background'
            }`}
          >
            <div className='flex items-center justify-between'>
              <h4 className='font-bold text-sm'>Luxury Style</h4>
              {tier === 'luxury' && (
                <span className='text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary'>
                  Active Preference
                </span>
              )}
            </div>
            <div className='text-2xl font-bold text-foreground'>
              ~₹{formatINR(pricingData.dailyTotals.luxury)}/day
            </div>
            <p className='text-xs text-muted-foreground'>
              ~₹{formatINR(pricingData.dailyTotals.luxury * days * travelers + (breakdown.flightsAvailable ? Math.round((pricingData.flightRange.min + pricingData.flightRange.max) / 2) * travelers : 0))} total
            </p>
            <ul className='text-xs text-muted-foreground space-y-1 pt-2 border-t'>
              <li>• Stays: 5★ Luxury hotels & resorts (~₹{formatINR(pricingData.accommodation.luxury.nightly)}/nt)</li>
              <li>• Food: Fine dining & gourmet tasting (~₹{formatINR(pricingData.food.luxury.daily)}/day)</li>
              <li>• Transit: Private chauffeured cars (~₹{formatINR(pricingData.transportation.luxury.daily)}/day)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
