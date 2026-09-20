"use client";

import React, { Suspense, useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  POPULAR_DESTINATIONS_PRICING,
  DestinationPricing,
  getDestinationPricing,
  calculateTripCostBreakdown,
  parseDurationToDays,
  formatINR,
} from "@/lib/pricingData";
import { useTrip } from "@/context/TripContext";
import {
  Plane,
  Hotel,
  Utensils,
  Compass,
  Car,
  Wallet,
  Calendar,
  ArrowLeft,
  Sparkles,
  Info,
  Search,
  CheckCircle2,
  TrendingUp,
  IndianRupee,
} from "lucide-react";

function PricingLoading() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
      <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      <p className="text-sm text-muted-foreground">Loading travel pricing guides...</p>
    </div>
  );
}

function PricingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { activeTrip, clearActiveTrip } = useTrip();

  // Search parameter takes priority, followed by activeTrip context
  const paramDestination = searchParams.get("destination");
  const paramDays = searchParams.get("days");
  const paramBudget = searchParams.get("budget");

  const destination = (paramDestination || activeTrip?.destination || "").trim();
  const duration = paramDays || activeTrip?.duration || "";
  const budget = paramBudget || activeTrip?.budget || "";

  // Search filter for general pricing list
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All");

  const regions = ["All", "Europe", "Asia", "Southeast Asia", "North America", "Middle East"];

  const filteredDestinations = useMemo(() => {
    return POPULAR_DESTINATIONS_PRICING.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.highlights.some((h) => h.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesRegion = selectedRegion === "All" || item.region === selectedRegion;
      return matchesSearch && matchesRegion;
    });
  }, [searchTerm, selectedRegion]);

  // ==========================================
  // CASE 2: DESTINATION HAS BEEN ENTERED
  // ==========================================
  if (destination) {
    const pricing = getDestinationPricing(destination);
    const breakdown = calculateTripCostBreakdown(pricing, duration, budget);
    const daysCount = parseDurationToDays(duration);

    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12 space-y-8">
        {/* Navigation & Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6">
          <div className="space-y-1">
            <button
              onClick={() => {
                clearActiveTrip();
                router.push("/pricing");
              }}
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-2 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Explore all popular destinations</span>
            </button>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                <Sparkles className="w-3.5 h-3.5" /> Destination Cost Guide
              </span>
              {daysCount && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                  <Calendar className="w-3 h-3" /> {daysCount} Days
                </span>
              )}
              {budget && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                  <Wallet className="w-3 h-3" /> {budget} Budget
                </span>
              )}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-tight">
              {pricing.name} — Estimated Trip Cost
            </h1>
            <p className="text-muted-foreground text-sm max-w-2xl">{pricing.tagline}</p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link href="/create-new-trip">
              <Button className="shadow-sm">Plan Trip with AI</Button>
            </Link>
          </div>
        </div>

        {/* Disclaimer Banner */}
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div>
            <strong>Disclaimer:</strong> Prices are estimates in Indian Rupees (₹) and may vary based on availability, travel season, dates, and booking time.
          </div>
        </div>

        {/* Primary Summary Highlight Card */}
        <div className="rounded-2xl border bg-card p-6 md:p-8 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {breakdown.isDailyOnly ? "Estimated Daily Budget" : `Calculated Total for ${breakdown.days} Days`}
              </span>
              <div className="text-4xl md:text-5xl font-extrabold text-primary mt-1">
                ₹{formatINR(breakdown.grandTotal)}
                <span className="text-sm md:text-base font-normal text-muted-foreground ml-2">
                  {breakdown.isDailyOnly ? "/ day (excl. flights)" : "total estimated expense"}
                </span>
              </div>
              {!breakdown.isDailyOnly && (
                <p className="text-xs text-muted-foreground mt-1">
                  Includes ~₹{formatINR(breakdown.dailyTotal)} daily expenses × {breakdown.days} days + ~₹{formatINR(breakdown.flightEstimate)} average airfare
                </p>
              )}
            </div>

            <div className="flex items-center gap-3 bg-muted/50 p-3 rounded-xl">
              <TrendingUp className="w-5 h-5 text-primary" />
              <div className="text-xs">
                <span className="font-semibold block text-foreground">
                  Tier: {breakdown.selectedTier.toUpperCase()}
                </span>
                <span className="text-muted-foreground">
                  ₹{formatINR(breakdown.dailyTotal)}/day on ground
                </span>
              </div>
            </div>
          </div>

          {/* 5 Cost Categories Breakdown Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Flight */}
            <div className="border rounded-xl p-4 bg-muted/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">Round-trip Flights</span>
                <Plane className="w-4 h-4 text-primary" />
              </div>
              <div className="text-xl font-bold">{breakdown.flightRangeText}</div>
              <p className="text-[11px] text-muted-foreground leading-snug">
                {pricing.flightRange.description}
              </p>
            </div>

            {/* Accommodation */}
            <div className="border rounded-xl p-4 bg-muted/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">Hotels / Stays</span>
                <Hotel className="w-4 h-4 text-primary" />
              </div>
              <div className="text-xl font-bold">
                ₹{formatINR(pricing.accommodation[breakdown.selectedTier].nightly)}
                <span className="text-xs font-normal text-muted-foreground"> / night</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-snug">
                {pricing.accommodation[breakdown.selectedTier].label}
              </p>
            </div>

            {/* Food */}
            <div className="border rounded-xl p-4 bg-muted/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">Food & Dining</span>
                <Utensils className="w-4 h-4 text-primary" />
              </div>
              <div className="text-xl font-bold">
                ₹{formatINR(pricing.food[breakdown.selectedTier].daily)}
                <span className="text-xs font-normal text-muted-foreground"> / day</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-snug">
                {pricing.food[breakdown.selectedTier].description}
              </p>
            </div>

            {/* Activities */}
            <div className="border rounded-xl p-4 bg-muted/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">Activities & Sights</span>
                <Compass className="w-4 h-4 text-primary" />
              </div>
              <div className="text-xl font-bold">
                ₹{formatINR(pricing.activities[breakdown.selectedTier].daily)}
                <span className="text-xs font-normal text-muted-foreground"> / day</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-snug">
                {pricing.activities[breakdown.selectedTier].description}
              </p>
            </div>

            {/* Transportation */}
            <div className="border rounded-xl p-4 bg-muted/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">Local Transit</span>
                <Car className="w-4 h-4 text-primary" />
              </div>
              <div className="text-xl font-bold">
                ₹{formatINR(pricing.transportation[breakdown.selectedTier].daily)}
                <span className="text-xs font-normal text-muted-foreground"> / day</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-snug">
                {pricing.transportation[breakdown.selectedTier].description}
              </p>
            </div>
          </div>
        </div>

        {/* Comparison: Budget vs Moderate vs Luxury Tiers */}
        <div className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold">Travel Style Comparison</h2>
            <p className="text-sm text-muted-foreground">
              Compare estimated daily and trip costs across Budget, Moderate, and Luxury travel styles in {pricing.name}.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Budget Tier */}
            <div
              className={`rounded-2xl border p-6 bg-card space-y-5 transition-all relative ${
                breakdown.selectedTier === "budget"
                  ? "ring-2 ring-primary shadow-md border-primary"
                  : "border-border"
              }`}
            >
              {breakdown.selectedTier === "budget" && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[11px] font-bold px-3 py-0.5 rounded-full shadow-xs">
                  Your Selected Preference
                </div>
              )}
              <div className="border-b pb-4">
                <h3 className="font-bold text-lg">Budget-Friendly</h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Backpackers, hostels, authentic street food & public transit.
                </p>
                <div className="text-3xl font-extrabold text-foreground mt-3">
                  ₹{formatINR(pricing.dailyTotals.budget)}
                  <span className="text-xs font-normal text-muted-foreground"> / day</span>
                </div>
                {daysCount && (
                  <p className="text-xs font-semibold text-primary mt-1">
                    ~₹{formatINR(pricing.dailyTotals.budget * daysCount + Math.round((pricing.flightRange.min + pricing.flightRange.max) / 2))} total ({daysCount} days + flights)
                  </p>
                )}
              </div>

              <ul className="space-y-3 text-xs">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong>Stays (~₹{formatINR(pricing.accommodation.budget.nightly)}/nt):</strong>{" "}
                    {pricing.accommodation.budget.description}
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong>Food (~₹{formatINR(pricing.food.budget.daily)}/day):</strong>{" "}
                    {pricing.food.budget.description}
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong>Activities (~₹{formatINR(pricing.activities.budget.daily)}/day):</strong>{" "}
                    {pricing.activities.budget.description}
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong>Transit (~₹{formatINR(pricing.transportation.budget.daily)}/day):</strong>{" "}
                    {pricing.transportation.budget.description}
                  </div>
                </li>
              </ul>
            </div>

            {/* Moderate Tier */}
            <div
              className={`rounded-2xl border p-6 bg-card space-y-5 transition-all relative ${
                breakdown.selectedTier === "moderate"
                  ? "ring-2 ring-primary shadow-md border-primary"
                  : "border-border"
              }`}
            >
              {breakdown.selectedTier === "moderate" && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[11px] font-bold px-3 py-0.5 rounded-full shadow-xs">
                  Your Selected Preference
                </div>
              )}
              <div className="border-b pb-4">
                <h3 className="font-bold text-lg">Moderate (Recommended)</h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Boutique 3-4★ hotels, casual sit-down dining, tours & comfort.
                </p>
                <div className="text-3xl font-extrabold text-foreground mt-3">
                  ₹{formatINR(pricing.dailyTotals.moderate)}
                  <span className="text-xs font-normal text-muted-foreground"> / day</span>
                </div>
                {daysCount && (
                  <p className="text-xs font-semibold text-primary mt-1">
                    ~₹{formatINR(pricing.dailyTotals.moderate * daysCount + Math.round((pricing.flightRange.min + pricing.flightRange.max) / 2))} total ({daysCount} days + flights)
                  </p>
                )}
              </div>

              <ul className="space-y-3 text-xs">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong>Stays (~₹{formatINR(pricing.accommodation.moderate.nightly)}/nt):</strong>{" "}
                    {pricing.accommodation.moderate.description}
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong>Food (~₹{formatINR(pricing.food.moderate.daily)}/day):</strong>{" "}
                    {pricing.food.moderate.description}
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong>Activities (~₹{formatINR(pricing.activities.moderate.daily)}/day):</strong>{" "}
                    {pricing.activities.moderate.description}
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong>Transit (~₹{formatINR(pricing.transportation.moderate.daily)}/day):</strong>{" "}
                    {pricing.transportation.moderate.description}
                  </div>
                </li>
              </ul>
            </div>

            {/* Luxury Tier */}
            <div
              className={`rounded-2xl border p-6 bg-card space-y-5 transition-all relative ${
                breakdown.selectedTier === "luxury"
                  ? "ring-2 ring-primary shadow-md border-primary"
                  : "border-border"
              }`}
            >
              {breakdown.selectedTier === "luxury" && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[11px] font-bold px-3 py-0.5 rounded-full shadow-xs">
                  Your Selected Preference
                </div>
              )}
              <div className="border-b pb-4">
                <h3 className="font-bold text-lg">Luxury & Premium</h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  5★ luxury resorts, fine dining, private drivers & VIP access.
                </p>
                <div className="text-3xl font-extrabold text-foreground mt-3">
                  ₹{formatINR(pricing.dailyTotals.luxury)}
                  <span className="text-xs font-normal text-muted-foreground"> / day</span>
                </div>
                {daysCount && (
                  <p className="text-xs font-semibold text-primary mt-1">
                    ~₹{formatINR(pricing.dailyTotals.luxury * daysCount + Math.round((pricing.flightRange.min + pricing.flightRange.max) / 2))} total ({daysCount} days + flights)
                  </p>
                )}
              </div>

              <ul className="space-y-3 text-xs">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong>Stays (~₹{formatINR(pricing.accommodation.luxury.nightly)}/nt):</strong>{" "}
                    {pricing.accommodation.luxury.description}
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong>Food (~₹{formatINR(pricing.food.luxury.daily)}/day):</strong>{" "}
                    {pricing.food.luxury.description}
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong>Activities (~₹{formatINR(pricing.activities.luxury.daily)}/day):</strong>{" "}
                    {pricing.activities.luxury.description}
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong>Transit (~₹{formatINR(pricing.transportation.luxury.daily)}/day):</strong>{" "}
                    {pricing.transportation.luxury.description}
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // CASE 1: GENERAL POPULAR DESTINATIONS PRICING
  // ==========================================
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12 space-y-10">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
          <Sparkles className="w-3.5 h-3.5" /> Travel Pricing Guides
        </div>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
          Pricing Recommendations for <span className="text-primary">Popular Destinations</span>
        </h1>
        <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
          Plan your travel budget with confidence. Explore estimated flight ranges, hotel options, daily food costs, and activity budgets across famous destinations around the world.
        </p>
      </div>

      {/* Disclaimer Alert */}
      <div className="p-3.5 rounded-xl bg-muted/60 border text-xs text-muted-foreground flex items-start gap-2.5 max-w-3xl mx-auto">
        <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
        <div>
          <strong>Disclaimer:</strong> Prices are estimates in Indian Rupees (₹) and may vary based on availability, travel season, dates, and booking time.
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-card border p-3 rounded-2xl shadow-xs">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search city, country, or attraction..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 text-xs md:text-sm bg-transparent border-0 focus:outline-hidden focus:ring-0"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {regions.map((reg) => (
            <button
              key={reg}
              onClick={() => setSelectedRegion(reg)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                selectedRegion === reg
                  ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              {reg}
            </button>
          ))}
        </div>
      </div>

      {/* Destination Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDestinations.map((dest: DestinationPricing) => (
          <div
            key={dest.id}
            className="border rounded-2xl overflow-hidden bg-card shadow-sm hover:shadow-md transition-all flex flex-col group"
          >
            {/* Destination Image Banner */}
            <div className="relative h-44 w-full overflow-hidden bg-muted">
              <img
                src={dest.imageUrl}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                {dest.country}
              </div>
              <div className="absolute bottom-3 left-4 text-white">
                <h3 className="text-xl font-bold">{dest.name}</h3>
                <span className="text-xs text-white/80">{dest.region}</span>
              </div>
            </div>

            {/* Content & Cost Estimates */}
            <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
              <p className="text-xs text-muted-foreground line-clamp-2">{dest.tagline}</p>

              <div className="space-y-2.5 border-y py-3 text-xs">
                {/* Flight Range */}
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Plane className="w-3.5 h-3.5 text-primary" /> Approx. Flight
                  </span>
                  <span className="font-semibold text-foreground">
                    ₹{formatINR(dest.flightRange.min)} - ₹{formatINR(dest.flightRange.max)}
                  </span>
                </div>

                {/* Hotel Range */}
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Hotel className="w-3.5 h-3.5 text-primary" /> Hotel / Night
                  </span>
                  <span className="font-semibold text-foreground">
                    ₹{formatINR(dest.accommodation.budget.nightly)} - ₹{formatINR(dest.accommodation.luxury.nightly)}
                  </span>
                </div>

                {/* Daily Food */}
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Utensils className="w-3.5 h-3.5 text-primary" /> Daily Food
                  </span>
                  <span className="font-semibold text-foreground">
                    ~₹{formatINR(dest.food.moderate.daily)} / day
                  </span>
                </div>

                {/* Daily Activity */}
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Compass className="w-3.5 h-3.5 text-primary" /> Sightseeing
                  </span>
                  <span className="font-semibold text-foreground">
                    ~₹{formatINR(dest.activities.moderate.daily)} / day
                  </span>
                </div>

                {/* Total Daily Budget */}
                <div className="flex items-center justify-between pt-1 border-t border-dashed">
                  <span className="font-semibold text-foreground">Daily Budget (Est.)</span>
                  <span className="font-bold text-primary text-sm">
                    ₹{formatINR(dest.dailyTotals.budget)} - ₹{formatINR(dest.dailyTotals.moderate)} / day
                  </span>
                </div>
              </div>

              {/* Highlights */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {dest.highlights.slice(0, 3).map((h, i) => (
                  <span
                    key={i}
                    className="text-[10px] px-2 py-0.5 rounded-md bg-muted text-muted-foreground font-medium"
                  >
                    {h}
                  </span>
                ))}
              </div>

              {/* Action Button */}
              <Link href={`/pricing?destination=${encodeURIComponent(dest.name)}`} className="w-full pt-2">
                <Button variant="outline" size="sm" className="w-full text-xs font-semibold hover:bg-primary hover:text-primary-foreground transition-all">
                  View Detailed Price Breakdown →
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filteredDestinations.length === 0 && (
        <div className="text-center py-12 space-y-3">
          <p className="text-muted-foreground text-sm">No destinations matching "{searchTerm}".</p>
          <Button variant="ghost" size="sm" onClick={() => setSearchTerm("")}>
            Clear Search
          </Button>
        </div>
      )}
    </div>
  );
}

export default function PricingPage() {
  return (
    <Suspense fallback={<PricingLoading />}>
      <PricingContent />
    </Suspense>
  );
}
