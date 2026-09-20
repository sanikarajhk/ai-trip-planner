"use client";

import React, { Suspense, useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTrip } from "@/context/TripContext";
import {
  Plane,
  Calendar,
  ArrowRight,
  Search,
  Clock,
  Loader2,
  AlertCircle,
  ExternalLink,
  ChevronLeft,
  MapPin,
  Sparkles,
  Info,
} from "lucide-react";

export type FlightResult = {
  airline: string;
  flightNumber: string;
  departureAirport: string;
  arrivalAirport: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: string;
  price?: string;
  status: string;
};

function FlightsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { activeTrip, updateActiveTrip } = useTrip();

  // Read from query params, falling back to activeTrip context
  const initialSource = searchParams.get("source") || activeTrip?.source || "";
  const initialDest = searchParams.get("destination") || activeTrip?.destination || "";
  const initialDate = searchParams.get("date") || activeTrip?.startDate || "";

  const [source, setSource] = useState(initialSource);
  const [destination, setDestination] = useState(initialDest);
  const [date, setDate] = useState(initialDate);

  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [flights, setFlights] = useState<FlightResult[]>([]);
  const [sourceAirport, setSourceAirport] = useState<{ code: string; name: string; city: string } | null>(null);
  const [destAirport, setDestAirport] = useState<{ code: string; name: string; city: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [requiresConfig, setRequiresConfig] = useState(false);
  const [providerRequirement, setProviderRequirement] = useState<string | null>(null);
  const [liveLinks, setLiveLinks] = useState<{ googleFlights?: string; skyscanner?: string } | null>(null);

  const searchFlights = useCallback(
    async (src: string, dst: string, dt: string) => {
      const cleanSrc = src.trim();
      const cleanDst = dst.trim();
      if (!cleanSrc || !cleanDst) return;

      setLoading(true);
      setError(null);
      setHasSearched(true);

      // Persist in TripContext so state survives reloads and transitions
      updateActiveTrip({
        source: cleanSrc,
        destination: cleanDst,
        startDate: dt.trim() || undefined,
      });

      // Update URL search parameters without reloading
      const params = new URLSearchParams();
      params.set("source", cleanSrc);
      params.set("destination", cleanDst);
      if (dt.trim()) params.set("date", dt.trim());
      router.replace(`/flights?${params.toString()}`);

      try {
        const queryParams = new URLSearchParams();
        queryParams.set("source", cleanSrc);
        queryParams.set("destination", cleanDst);
        if (dt.trim()) queryParams.set("date", dt.trim());

        const res = await fetch(`/api/flights?${queryParams.toString()}`);
        if (!res.ok) {
          throw new Error("API failed");
        }

        const data = await res.json();
        setFlights(data.flights || []);
        setSourceAirport(data.sourceAirport || null);
        setDestAirport(data.destAirport || null);
        setRequiresConfig(Boolean(data.requiresConfig));
        setProviderRequirement(data.providerRequirement || null);
        setLiveLinks(data.liveSearchLinks || null);
      } catch (err) {
        console.error("Flight search failed:", err);
        setError("Unable to retrieve flight information right now. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [router, updateActiveTrip]
  );

  // Auto-search on initial load if both source and destination are already present
  useEffect(() => {
    if (initialSource.trim() && initialDest.trim() && !hasSearched) {
      searchFlights(initialSource, initialDest, initialDate);
    }
  }, [initialSource, initialDest, initialDate, hasSearched, searchFlights]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    searchFlights(source, destination, date);
  };

  // Determine what information is missing to provide contextual prompts
  const isSourceMissing = !source.trim();
  const isDestMissing = !destination.trim();
  const isBothMissing = isSourceMissing && isDestMissing;

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 md:px-6 space-y-6">
      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <Link href="/create-new-trip">
          <Button variant="ghost" size="sm" className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground">
            <ChevronLeft className="w-4 h-4" /> Back to Trip Planner
          </Button>
        </Link>
        {activeTrip?.destination && (
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-primary" /> Connected to active trip: <strong>{activeTrip.destination}</strong>
          </span>
        )}
      </div>

      {/* Header Banner */}
      <div className="border rounded-2xl p-6 md:p-8 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-primary/20 space-y-2">
        <div className="flex items-center gap-2 text-primary text-xs md:text-sm font-semibold uppercase tracking-wider">
          <Plane className="w-4 h-4" />
          <span>Flight Search & Schedules</span>
        </div>
        <h1 className="text-2xl md:text-4xl font-bold tracking-tight">
          {source.trim() && destination.trim()
            ? `Flights from ${source} to ${destination}`
            : source.trim()
            ? `Flights departing from ${source}`
            : destination.trim()
            ? `Flights to ${destination}`
            : "Search Flights"}
        </h1>
        <p className="text-sm md:text-base text-muted-foreground max-w-2xl">
          Check direct airline routes, scheduled timings, flight numbers, and live availability for your journey.
        </p>
      </div>

      {/* Missing Information Prompt Banners */}
      {isBothMissing && (
        <div className="p-4 bg-muted/50 border rounded-xl flex items-center gap-3 text-sm text-muted-foreground">
          <Info className="w-4 h-4 text-primary shrink-0" />
          <span>Enter your departure city (source) and destination city below to find available flights.</span>
        </div>
      )}
      {!isBothMissing && isSourceMissing && (
        <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl flex items-center gap-3 text-sm text-primary">
          <Info className="w-4 h-4 shrink-0" />
          <span>Destination is set to <strong>{destination}</strong>. Please enter your source (departure city) to search flights.</span>
        </div>
      )}
      {!isBothMissing && isDestMissing && (
        <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl flex items-center gap-3 text-sm text-primary">
          <Info className="w-4 h-4 shrink-0" />
          <span>Departure city is set to <strong>{source}</strong>. Please enter your destination city to search flights.</span>
        </div>
      )}

      {/* Search Filter Form */}
      <div className="border rounded-2xl p-5 bg-card shadow-xs">
        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          {/* Source Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              Source (From)
            </label>
            <Input
              type="text"
              placeholder="e.g. Bangalore"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="h-11 font-medium"
              required
            />
          </div>

          {/* Destination Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              Destination (To)
            </label>
            <Input
              type="text"
              placeholder="e.g. Delhi"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="h-11 font-medium"
              required
            />
          </div>

          {/* Departure Date */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-primary" />
              Departure Date
            </label>
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-11 font-medium"
            />
          </div>

          {/* Search Button */}
          <Button
            type="submit"
            disabled={loading || !source.trim() || !destination.trim()}
            className="h-11 flex items-center justify-center gap-2 font-semibold"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            <span>Search Flights</span>
          </Button>
        </form>
      </div>

      {/* Results Section */}
      <div className="space-y-4 pt-2">
        {loading && (
          <div className="border rounded-2xl p-12 text-center bg-card flex flex-col items-center justify-center space-y-3">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="text-sm font-medium">Searching flight schedules for {source} → {destination}...</p>
          </div>
        )}

        {!loading && error && (
          <div className="border border-destructive/30 bg-destructive/5 rounded-2xl p-6 text-center text-destructive space-y-2">
            <AlertCircle className="w-6 h-6 mx-auto" />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {!loading && !error && hasSearched && flights.length === 0 && !requiresConfig && (
          <div className="border rounded-2xl p-12 text-center bg-card space-y-3">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto text-muted-foreground">
              <Plane className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold">No flights found for this route/date.</h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Please check your route or try an alternative departure date.
            </p>
          </div>
        )}

        {/* Live Provider Notice Card if no external flight API key configured */}
        {!loading && !error && hasSearched && requiresConfig && (
          <div className="border rounded-2xl p-6 md:p-8 bg-card shadow-xs space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Info className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold">Flight Data Provider Integration</h3>
                <p className="text-sm text-muted-foreground">
                  {providerRequirement || "Live flight availability and pricing require an external flight API key (such as Aviationstack, Amadeus, or SerpApi Google Flights)."}
                </p>
              </div>
            </div>

            {/* Route Summary */}
            <div className="p-4 bg-muted/40 rounded-xl border flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div>
                  <span className="text-xs text-muted-foreground">Origin</span>
                  <p className="font-bold text-base">{sourceAirport?.city || source} ({sourceAirport?.code})</p>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground" />
                <div>
                  <span className="text-xs text-muted-foreground">Destination</span>
                  <p className="font-bold text-base">{destAirport?.city || destination} ({destAirport?.code})</p>
                </div>
              </div>

              {date && (
                <div className="text-xs text-muted-foreground">
                  Date: <span className="font-semibold text-foreground">{date}</span>
                </div>
              )}
            </div>

            {/* Live Search Fallback Links */}
            {liveLinks && (
              <div className="space-y-3 pt-2">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Check Real Live Flights & Bookings Immediately:
                </p>
                <div className="flex flex-wrap gap-3">
                  {liveLinks.googleFlights && (
                    <a
                      href={liveLinks.googleFlights}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex"
                    >
                      <Button className="flex items-center gap-2">
                        <span>Search on Google Flights</span>
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </a>
                  )}
                  {liveLinks.skyscanner && (
                    <a
                      href={liveLinks.skyscanner}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex"
                    >
                      <Button variant="outline" className="flex items-center gap-2">
                        <span>Search on Skyscanner</span>
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Live Flight Result Cards */}
        {!loading && !error && flights.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
              <span>Showing {flights.length} available flight schedule{flights.length === 1 ? "" : "s"}</span>
              <span>{sourceAirport?.code || source} → {destAirport?.code || destination}</span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {flights.map((flight, idx) => (
                <div
                  key={idx}
                  className="border rounded-2xl p-5 bg-card hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-base">{flight.airline}</span>
                      <span className="text-xs px-2 py-0.5 rounded-md bg-muted text-muted-foreground font-mono">
                        {flight.flightNumber}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-medium">
                        {flight.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-sm">
                      <div>
                        <p className="font-semibold text-base">{flight.departureTime}</p>
                        <p className="text-xs text-muted-foreground">{flight.departureAirport}</p>
                      </div>

                      <div className="flex flex-col items-center px-2">
                        <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {flight.duration}
                        </span>
                        <div className="w-20 md:w-28 h-px bg-border my-1 relative">
                          <Plane className="w-3 h-3 text-primary absolute -top-1.5 left-1/2 -translate-x-1/2 rotate-90" />
                        </div>
                        <span className="text-[11px] text-muted-foreground font-medium">{flight.stops}</span>
                      </div>

                      <div>
                        <p className="font-semibold text-base">{flight.arrivalTime}</p>
                        <p className="text-xs text-muted-foreground">{flight.arrivalAirport}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex md:flex-col items-center md:items-end justify-between md:justify-center border-t md:border-t-0 pt-3 md:pt-0 gap-2">
                    {flight.price && (
                      <span className="text-xl font-bold text-primary">{flight.price}</span>
                    )}
                    <a
                      href={`https://www.google.com/travel/flights?q=flight+${flight.airline}+${flight.flightNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button size="sm" variant="outline" className="flex items-center gap-1 text-xs">
                        <span>Check Details</span>
                        <ExternalLink className="w-3 h-3" />
                      </Button>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function FlightsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      }
    >
      <FlightsContent />
    </Suspense>
  );
}
