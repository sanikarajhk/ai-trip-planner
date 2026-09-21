/**
 * Geocoding Service for AI Trip Planner
 * Provides instant offline coordinate resolution for common cities and states,
 * with Mapbox Geocoding API fallback for global destinations.
 */

export const STATIC_CITY_COORDINATES: Record<string, [number, number]> = {
  // Karnataka & South India
  karnataka: [75.71, 15.31],
  bengaluru: [77.59, 12.97],
  bangalore: [77.59, 12.97],
  mysore: [76.64, 12.30],
  mysuru: [76.64, 12.30],
  hassan: [76.10, 13.01],
  coorg: [75.74, 12.42],
  madikeri: [75.74, 12.42],
  kodagu: [75.74, 12.42],
  chikmagalur: [75.77, 13.32],
  chikkamagaluru: [75.77, 13.32],
  mangalore: [74.86, 12.91],
  mangaluru: [74.86, 12.91],
  udupi: [74.74, 13.34],
  hampi: [76.46, 15.33],
  gokarna: [74.32, 14.54],
  hubli: [75.12, 15.36],
  dharwad: [75.00, 15.45],
  belur: [75.86, 13.16],
  halebidu: [75.99, 13.21],
  shivamogga: [75.57, 13.93],
  shimoga: [75.57, 13.93],

  // Other Indian States & Regions
  "tamil nadu": [78.65, 11.12],
  kerala: [76.27, 10.85],
  goa: [74.00, 15.30],
  maharashtra: [75.71, 19.75],
  rajasthan: [74.21, 27.02],
  gujarat: [71.19, 22.25],
  "andhra pradesh": [80.19, 15.91],
  telangana: [79.01, 18.11],
  "uttar pradesh": [80.94, 26.84],
  "himachal pradesh": [77.17, 31.10],
  uttarakhand: [79.01, 30.06],
  punjab: [75.34, 31.14],
  "west bengal": [87.85, 22.98],
  "jammu and kashmir": [74.79, 33.77],
  "jammu & kashmir": [74.79, 33.77],
  ladakh: [77.58, 34.15],
  sikkim: [88.51, 27.53],
  assam: [92.93, 26.20],
  meghalaya: [91.36, 25.46],

  // Indian Cities
  chennai: [80.27, 13.08],
  madras: [80.27, 13.08],
  ooty: [76.70, 11.41],
  udhagamandalam: [76.70, 11.41],
  kodaikanal: [77.49, 10.24],
  coimbatore: [76.96, 11.02],
  madurai: [78.12, 9.93],
  pondicherry: [79.81, 11.94],
  puducherry: [79.81, 11.94],
  kochi: [76.27, 9.93],
  cochin: [76.27, 9.93],
  munnar: [77.06, 10.09],
  wayanad: [76.13, 11.68],
  alleppey: [76.33, 9.49],
  alappuzha: [76.33, 9.49],
  trivandrum: [76.94, 8.52],
  thiruvananthapuram: [76.94, 8.52],
  varkala: [76.72, 8.74],
  mumbai: [72.88, 19.08],
  bombay: [72.88, 19.08],
  pune: [73.86, 18.52],
  panaji: [73.83, 15.50],
  lonavala: [73.41, 18.75],
  hyderabad: [78.49, 17.38],
  visakhapatnam: [83.22, 17.69],
  vizag: [83.22, 17.69],
  delhi: [77.21, 28.61],
  "new delhi": [77.21, 28.61],
  jaipur: [75.79, 26.91],
  udaipur: [73.71, 24.59],
  jodhpur: [73.02, 26.24],
  jaisalmer: [70.92, 26.92],
  pushkar: [74.55, 26.49],
  varanasi: [82.97, 25.32],
  agra: [78.01, 27.18],
  lucknow: [80.95, 26.85],
  rishikesh: [78.27, 30.09],
  haridwar: [78.16, 29.95],
  dehradun: [78.03, 30.32],
  mussoorie: [78.08, 30.46],
  nainital: [79.46, 29.39],
  shimla: [77.17, 31.10],
  manali: [77.19, 32.24],
  dharamshala: [76.32, 32.22],
  srinagar: [74.80, 34.08],
  leh: [77.58, 34.15],
  kolkata: [88.36, 22.57],
  calcutta: [88.36, 22.57],
  darjeeling: [88.26, 27.04],
  gangtok: [88.61, 27.33],
  puri: [85.82, 19.81],
  shillong: [91.89, 25.58],
  guwahati: [91.74, 26.14],

  // Global Destinations
  paris: [2.35, 48.86],
  london: [-0.13, 51.51],
  tokyo: [139.69, 35.69],
  "new york": [-74.01, 40.71],
  "new york city": [-74.01, 40.71],
  nyc: [-74.01, 40.71],
  bali: [115.22, -8.67],
  denpasar: [115.22, -8.67],
  dubai: [55.27, 25.20],
  singapore: [103.82, 1.35],
  bangkok: [100.50, 13.76],
  phuket: [98.39, 7.89],
  rome: [12.50, 41.90],
  switzerland: [8.54, 47.38],
  zurich: [8.54, 47.38],
  geneva: [6.14, 46.20],
  amsterdam: [4.90, 52.37],
  barcelona: [2.17, 41.39],
  madrid: [-3.70, 40.42],
  sydney: [151.21, -33.87],
  melbourne: [144.96, -37.81],
  "kuala lumpur": [101.69, 3.14],
  vietnam: [105.83, 21.03],
  hanoi: [105.83, 21.03],
  "san francisco": [-122.42, 37.77],
  "los angeles": [-118.24, 34.05],
  chicago: [-87.63, 41.88],
  toronto: [-79.38, 43.65],
  vancouver: [-123.12, 49.28],
  berlin: [13.40, 52.52],
  munich: [11.58, 48.14],
  seoul: [126.98, 37.57],
  hongkong: [114.17, 22.32],
  "hong kong": [114.17, 22.32],
};

/**
 * Normalizes a destination string for matching.
 */
function cleanQuery(query: string): string {
  return query
    .toLowerCase()
    .replace(/^(the|city of|state of)\s+/i, "")
    .replace(/[^\w\s-]/g, "")
    .trim();
}

/**
 * Attempts immediate static coordinate resolution.
 */
export function getStaticCoordinates(destination: string): [number, number] | null {
  if (!destination || typeof destination !== "string") return null;

  const normalized = cleanQuery(destination);
  if (!normalized) return null;

  // Exact match
  if (STATIC_CITY_COORDINATES[normalized]) {
    return STATIC_CITY_COORDINATES[normalized];
  }

  // Comma split: e.g. "Paris, France" -> check "paris"
  const firstPart = normalized.split(/\s*,\s*|\s+in\s+/)[0]?.trim();
  if (firstPart && STATIC_CITY_COORDINATES[firstPart]) {
    return STATIC_CITY_COORDINATES[firstPart];
  }

  // Substring match
  for (const [key, coords] of Object.entries(STATIC_CITY_COORDINATES)) {
    if (normalized === key || normalized.includes(key) || key.includes(normalized)) {
      return coords;
    }
  }

  return null;
}

/**
 * Geocodes a destination into [longitude, latitude].
 * First checks fast static database, then falls back to Mapbox Geocoding API.
 */
export async function geocodeDestination(
  destination: string,
  mapboxToken?: string
): Promise<[number, number] | null> {
  if (!destination || typeof destination !== "string") return null;

  // 1. Instant static lookup (0 network latency)
  const staticCoords = getStaticCoordinates(destination);
  if (staticCoords) {
    return staticCoords;
  }

  // 2. Mapbox Geocoding API
  const token = mapboxToken || process.env.NEXT_PUBLIC_MAPBOX_API_KEY;
  if (!token) {
    return null;
  }

  try {
    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
      destination.trim()
    )}.json?access_token=${token}&limit=1`;

    const res = await fetch(url);
    if (!res.ok) return null;

    const data = await res.json();
    if (data.features && data.features.length > 0 && Array.isArray(data.features[0].center)) {
      const [lng, lat] = data.features[0].center;
      if (typeof lng === "number" && typeof lat === "number") {
        return [lng, lat];
      }
    }
  } catch (err) {
    console.warn("Mapbox geocoding error:", err);
  }

  return null;
}

/**
 * Extracts route entities (source, destination, duration, date) from user queries.
 */
export function extractRouteFromText(text: string): {
  source?: string;
  destination?: string;
  duration?: string;
  startDate?: string;
} {
  const clean = text.trim();
  let source: string | undefined;
  let destination: string | undefined;
  let duration: string | undefined;
  let startDate: string | undefined;

  // Pattern 0a: show me X on/in (the) (global) map / view X on map
  const mapShowMatch = clean.match(
    /(?:show\s+me|show|display|view|see|locate|open)\s+(?:the\s+)?([a-zA-Z\s]+?)\s+(?:in|on|at)\s+(?:the\s+)?(?:global\s+)?map/i
  );
  if (mapShowMatch) {
    destination = mapShowMatch[1].trim();
  }

  // Pattern 0b: map X / map of X
  if (!destination) {
    const mapMatch = clean.match(/^(?:map\s+of|map)\s+([a-zA-Z\s]+?)(?:\s+for\s+|\s+on\s+|$|\.|\?)/i);
    if (mapMatch) {
      destination = mapMatch[1].trim();
    }
  }

  // Pattern 0c: show X / show me X (e.g. "show New York", "show me Paris")
  if (!destination) {
    const showMatch = clean.match(/^(?:show\s+me|show)\s+([a-zA-Z\s]+?)(?:\s+for\s+|\s+on\s+|$|\.|\?)/i);
    if (showMatch) {
      const candidate = showMatch[1].trim();
      if (!/^(hotel|hotels|stay|stays|itinerary|pricing|flights|map)/i.test(candidate)) {
        destination = candidate;
      }
    }
  }

  // Pattern 0d: I want to visit X / wish to visit X / planning to visit X
  if (!destination) {
    const visitMatch = clean.match(
      /(?:i\s+want\s+to\s+visit|want\s+to\s+visit|wish\s+to\s+visit|planning\s+to\s+visit|plan\s+to\s+visit|heading\s+to|head\s+to)\s+([a-zA-Z\s]+?)(?:\s+for\s+|\s+from\s+|\s+on\s+|$|\.|\?)/i
    );
    if (visitMatch) {
      destination = visitMatch[1].trim();
    }
  }

  // Pattern 1: from X to Y
  if (!destination) {
    const fromToMatch = clean.match(
      /(?:from)\s+([a-zA-Z\s]+?)\s+(?:to)\s+([a-zA-Z\s]+?)(?:\s+for\s+|\s+on\s+|$|\.|\?)/i
    );
    if (fromToMatch) {
      source = fromToMatch[1].trim();
      destination = fromToMatch[2].trim();
    } else {
      // Pattern 2: from X
      const fromMatch = clean.match(
        /(?:departing from|leaving from|originating in|\bfrom)\s+([a-zA-Z\s]+?)(?:\s+for\s+|\s+to\s+|\s+on\s+|$|\.|\?)/i
      );
      if (fromMatch) {
        source = fromMatch[1].trim();
      }
      // Pattern 3: to Y / travel to Y / visit Y
      const toMatch = clean.match(
        /(?:travel to|travel in|go to|fly to|visit|visiting|headed to|trip to)\s+([a-zA-Z\s]+?)(?:\s+for\s+|\s+from\s+|\s+on\s+|$|\.|\?)/i
      );
      if (toMatch) {
        destination = toMatch[1].trim();
      } else {
        const fallbackTo = clean.match(
          /(?<!\b(?:want|need|like|hope|wish|plan))\s+to\s+([a-zA-Z\s]+?)(?:\s+for\s+|\s+from\s+|\s+on\s+|$|\.|\?)/i
        );
        if (fallbackTo) {
          destination = fallbackTo[1].trim();
        }
      }
    }
  } else {
    // If destination was already extracted by map/show pattern, still check if source was mentioned
    const fromMatch = clean.match(
      /(?:departing from|leaving from|originating in|\bfrom)\s+([a-zA-Z\s]+?)(?:\s+for\s+|\s+to\s+|\s+on\s+|$|\.|\?)/i
    );
    if (fromMatch) {
      source = fromMatch[1].trim();
    }
  }

  const durMatch = clean.match(/(\d+)\s*(?:days?|weeks?)/i);
  if (durMatch) {
    duration = durMatch[0].trim();
  }

  const dateMatch = clean.match(
    /(?:\bon\s+|\bdate:\s*|\bstarting\s+)(\d{4}-\d{2}-\d{2}|\d{1,2}(?:st|nd|rd|th)?\s+[A-Za-z]+|[A-Za-z]+\s+\d{1,2}(?:st|nd|rd|th)?)/i
  );
  if (dateMatch) {
    startDate = dateMatch[1].trim();
  }

  return { source, destination, duration, startDate };
}

/**
 * Detects user intent and appropriate tab targeting.
 */
export function detectUserIntent(text: string): {
  isMapIntent: boolean;
  isStaysIntent: boolean;
  isItineraryIntent: boolean;
  targetTab?: "map" | "suggestions" | "itinerary";
} {
  const clean = text.trim();
  const isMapIntent = /(\b(global\s+)?map\b|show.*map|view.*map|locate|take me to|navigate to)/i.test(clean);
  const isStaysIntent = /(\b(hotel|hotels|stay|stays|resort|resorts|hostel|hostels|accommodation|lodging|where to stay)\b)/i.test(clean);
  const isItineraryIntent = /(itinerary|complete trip|plan my|schedule|day by day|give me.*day|travel.*for \d+)/i.test(clean);

  let targetTab: "map" | "suggestions" | "itinerary" | undefined;
  if (isMapIntent) {
    targetTab = "map";
  } else if (isStaysIntent) {
    targetTab = "suggestions";
  } else if (isItineraryIntent) {
    targetTab = "itinerary";
  }

  return { isMapIntent, isStaysIntent, isItineraryIntent, targetTab };
}
