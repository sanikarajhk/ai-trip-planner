import { NextRequest, NextResponse } from "next/server";

// Comprehensive city to primary airport IATA code mapping
const CITY_TO_IATA: Record<string, { code: string; name: string; city: string }> = {
  bangalore: { code: "BLR", name: "Kempegowda International Airport", city: "Bangalore" },
  bengaluru: { code: "BLR", name: "Kempegowda International Airport", city: "Bangalore" },
  delhi: { code: "DEL", name: "Indira Gandhi International Airport", city: "Delhi" },
  mumbai: { code: "BOM", name: "Chhatrapati Shivaji Maharaj International Airport", city: "Mumbai" },
  chennai: { code: "MAA", name: "Chennai International Airport", city: "Chennai" },
  kolkata: { code: "CCU", name: "Netaji Subhash Chandra Bose International Airport", city: "Kolkata" },
  hyderabad: { code: "HYD", name: "Rajiv Gandhi International Airport", city: "Hyderabad" },
  goa: { code: "GOI", name: "Dabolim / Mopa Airport", city: "Goa" },
  kochi: { code: "COK", name: "Cochin International Airport", city: "Kochi" },
  ahmedabad: { code: "AMD", name: "Sardar Vallabhbhai Patel International Airport", city: "Ahmedabad" },
  pune: { code: "PNQ", name: "Pune Airport", city: "Pune" },
  jaipur: { code: "JAI", name: "Jaipur International Airport", city: "Jaipur" },
  paris: { code: "CDG", name: "Charles de Gaulle Airport", city: "Paris" },
  london: { code: "LHR", name: "Heathrow Airport", city: "London" },
  "new york": { code: "JFK", name: "John F. Kennedy International Airport", city: "New York" },
  tokyo: { code: "HND", name: "Haneda Airport", city: "Tokyo" },
  dubai: { code: "DXB", name: "Dubai International Airport", city: "Dubai" },
  singapore: { code: "SIN", name: "Singapore Changi Airport", city: "Singapore" },
  bali: { code: "DPS", name: "Ngurah Rai International Airport", city: "Bali" },
  bangkok: { code: "BKK", name: "Suvarnabhumi Airport", city: "Bangkok" },
  rome: { code: "FCO", name: "Leonardo da Vinci–Fiumicino Airport", city: "Rome" },
  zurich: { code: "ZRH", name: "Zurich Airport", city: "Zurich" },
  sydney: { code: "SYD", name: "Sydney Kingsford Smith Airport", city: "Sydney" },
};

function getAirportInfo(location: string): { code: string; name: string; city: string } {
  const normalized = location.toLowerCase().trim();
  for (const key in CITY_TO_IATA) {
    if (normalized.includes(key) || key.includes(normalized)) {
      return CITY_TO_IATA[key];
    }
  }
  const fallbackCode = location.slice(0, 3).toUpperCase();
  return { code: fallbackCode, name: `${location} Airport`, city: location };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const source = searchParams.get("source")?.trim();
    const destination = searchParams.get("destination")?.trim();
    const date = searchParams.get("date")?.trim();

    if (!source || !destination) {
      return NextResponse.json(
        { error: "Both source and destination are required to search flights." },
        { status: 400 }
      );
    }

    const sourceAirport = getAirportInfo(source);
    const destAirport = getAirportInfo(destination);

    // Check for Aviationstack API key
    const aviationStackKey = process.env.AVIATIONSTACK_API_KEY;
    // Check for SerpApi Google Flights API key
    const serpApiKey = process.env.SERPAPI_API_KEY;

    // 1. If Aviationstack API key is configured
    if (aviationStackKey) {
      try {
        const url = `https://api.aviationstack.com/v1/flights?access_key=${aviationStackKey}&dep_iata=${sourceAirport.code}&arr_iata=${destAirport.code}&limit=10`;
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          if (data.data && Array.isArray(data.data) && data.data.length > 0) {
            const flights = data.data.map((f: any) => ({
              airline: f.airline?.name || "Scheduled Airline",
              flightNumber: `${f.airline?.iata || ""}${f.flight?.number || ""}`.trim() || f.flight?.iata || "N/A",
              departureAirport: `${f.departure?.airport || sourceAirport.name} (${f.departure?.iata || sourceAirport.code})`,
              arrivalAirport: `${f.arrival?.airport || destAirport.name} (${f.arrival?.iata || destAirport.code})`,
              departureTime: f.departure?.scheduled ? new Date(f.departure.scheduled).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Scheduled",
              arrivalTime: f.arrival?.scheduled ? new Date(f.arrival.scheduled).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Scheduled",
              duration: "Direct",
              stops: "Non-stop",
              status: f.flight_status || "Scheduled",
            }));
            return NextResponse.json({
              configured: true,
              sourceAirport,
              destAirport,
              flights,
            });
          }
        }
      } catch (e) {
        console.error("Aviationstack API call error:", e);
      }
    }

    // 2. If SerpApi Google Flights key is configured
    if (serpApiKey) {
      try {
        const url = `https://serpapi.com/search.json?engine=google_flights&departure_id=${sourceAirport.code}&arrival_id=${destAirport.code}&outbound_date=${date || ""}&api_key=${serpApiKey}`;
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          const bestFlights = data.best_flights || data.other_flights || [];
          if (bestFlights.length > 0) {
            const flights = bestFlights.map((item: any) => {
              const leg = item.flights?.[0] || {};
              return {
                airline: leg.airline || "Scheduled Airline",
                flightNumber: leg.flight_number || "N/A",
                departureAirport: `${leg.departure_airport?.name || sourceAirport.name} (${leg.departure_airport?.id || sourceAirport.code})`,
                arrivalAirport: `${leg.arrival_airport?.name || destAirport.name} (${leg.arrival_airport?.id || destAirport.code})`,
                departureTime: leg.departure_airport?.time || "Scheduled",
                arrivalTime: leg.arrival_airport?.time || "Scheduled",
                duration: `${item.total_duration || 0} mins`,
                stops: item.flights?.length > 1 ? `${item.flights.length - 1} stop` : "Non-stop",
                price: item.price ? `$${item.price}` : undefined,
                status: "Available",
              };
            });
            return NextResponse.json({
              configured: true,
              sourceAirport,
              destAirport,
              flights,
            });
          }
        }
      } catch (e) {
        console.error("SerpApi Flights error:", e);
      }
    }

    // 3. If no external flight API is configured in the environment
    const googleFlightsUrl = `https://www.google.com/travel/flights?q=flights+from+${encodeURIComponent(sourceAirport.city)}+to+${encodeURIComponent(destAirport.city)}${date ? `+on+${encodeURIComponent(date)}` : ""}`;
    const skyscannerUrl = `https://www.skyscanner.com/transport/flights/${sourceAirport.code.toLowerCase()}/${destAirport.code.toLowerCase()}/`;

    return NextResponse.json({
      configured: false,
      requiresConfig: true,
      sourceAirport,
      destAirport,
      flights: [],
      message: "No live flight search API key configured in .env.local.",
      providerRequirement: "Live flight pricing and schedules require a flight data provider API (such as Aviationstack, Amadeus, or SerpApi Google Flights).",
      liveSearchLinks: {
        googleFlights: googleFlightsUrl,
        skyscanner: skyscannerUrl,
      },
    });
  } catch (error) {
    console.error("Flight search error:", error);
    return NextResponse.json(
      { error: "Unable to retrieve flight information right now. Please try again." },
      { status: 500 }
    );
  }
}
