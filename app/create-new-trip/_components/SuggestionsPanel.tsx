"use client";

import React from 'react';
import { Star, MapPin, ExternalLink, Hotel, Compass } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';

export interface HotelSuggestion {
  name: string;
  rating?: number;
  address?: string;
  price?: string;
  highlight?: string;
}

export interface PlaceSuggestion {
  name: string;
  category?: string;
  description: string;
}

export interface SuggestionsPanelProps {
  destination?: string;
  suggestions?: {
    hotels?: HotelSuggestion[];
    places?: PlaceSuggestion[];
  };
}

export default function SuggestionsPanel({ destination, suggestions }: SuggestionsPanelProps) {
  const hotels = suggestions?.hotels || [];
  const places = suggestions?.places || [];

  if (!destination && hotels.length === 0 && places.length === 0) {
    return (
      <div className="w-full h-[85vh] rounded-2xl border border-dashed border-border flex flex-col items-center justify-center p-8 text-center bg-card">
        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-3">
          <Compass className="w-7 h-7 text-primary" />
        </div>
        <h3 className="text-lg font-semibold mb-1">No Destination Selected Yet</h3>
        <p className="text-muted-foreground text-sm max-w-sm">
          Tell the AI assistant where you would like to travel, or share your travel preferences, and curated hotel recommendations and must-visit places will appear here!
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-[85vh] overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-sm space-y-8">
      {destination && (
        <div className="border-b pb-4">
          <div className="flex items-center gap-2 text-primary font-medium text-xs mb-1">
            <MapPin className="w-3.5 h-3.5 text-rose-500" /> Local Recommendations
          </div>
          <h2 className="text-2xl font-bold">Top Places & Stays in {destination}</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Curated stays and attractions tailored to your trip
          </p>
        </div>
      )}

      {/* Hotel Recommendations */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Hotel className="w-5 h-5 text-primary" />
          <h3 className="font-bold text-lg">Recommended Stays</h3>
        </div>

        {hotels.length === 0 ? (
          <p className="text-sm text-muted-foreground italic">Hotels will appear here as soon as your destination is detected.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {hotels.map((hotel, idx) => {
              const query = encodeURIComponent(`${hotel.name} ${destination || ''}`);
              const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;

              return (
                <div
                  key={idx}
                  className="flex flex-col justify-between border rounded-xl p-4 bg-background shadow-xs hover:shadow-md transition-shadow"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-bold text-base leading-tight">{hotel.name}</h4>
                      {hotel.price && (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-muted text-foreground shrink-0">
                          {hotel.price}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-xs">
                      <div className="flex items-center text-amber-500 font-semibold gap-0.5">
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className={`w-3.5 h-3.5 ${
                              starIdx < Math.round(hotel.rating || 4.5)
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-muted-foreground/30'
                            }`}
                          />
                        ))}
                        <span className="ml-1">{hotel.rating ? hotel.rating.toFixed(1) : '4.5'}</span>
                      </div>
                      {hotel.address && (
                        <span className="text-muted-foreground truncate">• {hotel.address}</span>
                      )}
                    </div>

                    {hotel.highlight && (
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {hotel.highlight}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 mt-auto">
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({
                        variant: "outline",
                        size: "sm",
                        className: "w-full flex items-center justify-center gap-1.5 text-xs font-medium",
                      })}
                    >
                      <span>View on Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Places to Visit */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-primary" />
          <h3 className="font-bold text-lg">Top Places to Visit</h3>
        </div>

        {places.length === 0 ? (
          <p className="text-sm text-muted-foreground italic">Attractions will appear here as soon as your destination is detected.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {places.map((place, idx) => (
              <div key={idx} className="border rounded-xl p-4 bg-background shadow-xs hover:shadow-md transition-shadow space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-semibold text-sm leading-tight">{place.name}</h4>
                  {place.category && (
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium shrink-0">
                      {place.category}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  {place.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
