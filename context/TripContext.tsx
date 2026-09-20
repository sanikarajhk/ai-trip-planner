"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type ActiveTrip = {
  source?: string;
  destination?: string;
  duration?: string | number;
  startDate?: string;
  budget?: string;
  groupSize?: string;
  interests?: string[];
  coordinates?: [number, number];
};

type TripContextType = {
  activeTrip: ActiveTrip;
  setActiveTrip: React.Dispatch<React.SetStateAction<ActiveTrip>>;
  updateActiveTrip: (details: Partial<ActiveTrip>) => void;
  clearActiveTrip: () => void;
};

export const TripContext = createContext<TripContextType | undefined>(undefined);

const STORAGE_KEY = "ai_trip_active_trip";

export function TripProvider({ children }: { children: React.ReactNode }) {
  const [activeTrip, setActiveTrip] = useState<ActiveTrip>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = sessionStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY);
        if (saved) return JSON.parse(saved);
      } catch {}
    }
    return {};
  });

  const updateActiveTrip = (details: Partial<ActiveTrip>) => {
    setActiveTrip((prev) => {
      const updated = { ...prev, ...details };
      if (typeof window !== "undefined") {
        try {
          sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {}
      }
      return updated;
    });
  };

  const clearActiveTrip = () => {
    setActiveTrip({});
    if (typeof window !== "undefined") {
      try {
        sessionStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(STORAGE_KEY);
      } catch {}
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = sessionStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY);
        if (saved) {
          setActiveTrip(JSON.parse(saved));
        }
      } catch {}
    }
  }, []);

  return (
    <TripContext.Provider value={{ activeTrip, setActiveTrip, updateActiveTrip, clearActiveTrip }}>
      {children}
    </TripContext.Provider>
  );
}

export function useTrip() {
  const context = useContext(TripContext);
  if (!context) {
    return {
      activeTrip: {},
      setActiveTrip: () => {},
      updateActiveTrip: () => {},
      clearActiveTrip: () => {},
    };
  }
  return context;
}
