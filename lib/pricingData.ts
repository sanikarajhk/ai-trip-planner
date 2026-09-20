export interface AccommodationTier {
  nightly: number;
  label: string;
  description: string;
}

export interface FoodTier {
  daily: number;
  description: string;
}

export interface ActivityTier {
  daily: number;
  description: string;
}

export interface TransportTier {
  daily: number;
  description: string;
}

export interface DestinationPricing {
  id: string;
  name: string;
  country: string;
  region: string;
  tagline: string;
  imageUrl: string;
  currency: string;
  flightRange: {
    min: number;
    max: number;
    description: string;
  };
  accommodation: {
    budget: AccommodationTier;
    moderate: AccommodationTier;
    luxury: AccommodationTier;
  };
  food: {
    budget: FoodTier;
    moderate: FoodTier;
    luxury: FoodTier;
  };
  activities: {
    budget: ActivityTier;
    moderate: ActivityTier;
    luxury: ActivityTier;
  };
  transportation: {
    budget: TransportTier;
    moderate: TransportTier;
    luxury: TransportTier;
  };
  dailyTotals: {
    budget: number;
    moderate: number;
    luxury: number;
  };
  highlights: string[];
}

export const POPULAR_DESTINATIONS_PRICING: DestinationPricing[] = [
  {
    id: "paris",
    name: "Paris",
    country: "France",
    region: "Europe",
    tagline: "The City of Light, world-class art, fashion, and romantic culinary gems.",
    imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1170&auto=format&fit=crop",
    currency: "USD",
    flightRange: {
      min: 450,
      max: 950,
      description: "Typical round-trip flight from major international hubs",
    },
    accommodation: {
      budget: {
        nightly: 55,
        label: "Hostels & Budget Stays",
        description: "Cozy hostels or private budget rooms in peripheral arrondissements",
      },
      moderate: {
        nightly: 160,
        label: "3-4★ Boutique Hotels",
        description: "Charming boutique stays in central areas like Le Marais or Latin Quarter",
      },
      luxury: {
        nightly: 550,
        label: "5★ Palace Hotels",
        description: "Iconic luxury hotels overlooking the Eiffel Tower or Tuileries Garden",
      },
    },
    food: {
      budget: {
        daily: 32,
        description: "Fresh bakeries, street crepes, falafel on Rue des Rosiers, and grocery markets",
      },
      moderate: {
        daily: 75,
        description: "Classic Parisian bistros, sidewalk cafes, wine bars with prix-fixe menus",
      },
      luxury: {
        daily: 190,
        description: "Michelin-starred dining, river cruise gourmet dinners, premium wine pairings",
      },
    },
    activities: {
      budget: {
        daily: 18,
        description: "Free city strolls, Sacré-Cœur exterior, Jardin du Luxembourg, select museum passes",
      },
      moderate: {
        daily: 45,
        description: "Louvre Museum, Musée d'Orsay, Eiffel Tower summit, and Seine river cruises",
      },
      luxury: {
        daily: 130,
        description: "Private museum curator tours, Palais Garnier opera box, Moulin Rouge VIP seating",
      },
    },
    transportation: {
      budget: {
        daily: 9,
        description: "Navigo Easy card, metro, RER, and extensive walking along the Seine",
      },
      moderate: {
        daily: 20,
        description: "Unlimited central metro/bus passes plus occasional city rideshare",
      },
      luxury: {
        daily: 75,
        description: "Private chauffeur service, dedicated airport transfers, and premium taxis",
      },
    },
    dailyTotals: {
      budget: 114,
      moderate: 300,
      luxury: 945,
    },
    highlights: ["Eiffel Tower", "Louvre Museum", "Montmartre", "Seine Sunset Cruise"],
  },
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    region: "Southeast Asia",
    tagline: "Tropical paradise of lush rice terraces, sacred sea temples, and serene beaches.",
    imageUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1038&auto=format&fit=crop",
    currency: "USD",
    flightRange: {
      min: 650,
      max: 1300,
      description: "Round-trip international flight into Denpasar (DPS)",
    },
    accommodation: {
      budget: {
        nightly: 22,
        label: "Guest Houses & Homestays",
        description: "Clean Balinese homestays or surf hostels with pool and breakfast",
      },
      moderate: {
        nightly: 85,
        label: "Private Pool Villas & Boutique Resorts",
        description: "Stunning private pool villas in Ubud or trendy Canggu hotels",
      },
      luxury: {
        nightly: 380,
        label: "Ultra-Luxury Cliffside Resorts",
        description: "World-renowned clifftop retreats in Uluwatu or five-star jungle sanctuaries",
      },
    },
    food: {
      budget: {
        daily: 14,
        description: "Authentic local warungs (Nasi Goreng, Mie Goreng, fresh coconut water)",
      },
      moderate: {
        daily: 38,
        description: "Organic health cafes, beachfront seafood grills, smoothie bowls, and cocktails",
      },
      luxury: {
        daily: 110,
        description: "High-end cliffside sunset dining, chef tasting menus, and private beach dinners",
      },
    },
    activities: {
      budget: {
        daily: 12,
        description: "Temple visits (Tanah Lot, Uluwatu), beach sunsets, Campuhan Ridge Walk",
      },
      moderate: {
        daily: 35,
        description: "Mount Batur sunrise trek, surf lessons, spa day, and Nusa Penida island tour",
      },
      luxury: {
        daily: 115,
        description: "Private catamaran charter, helicopter tour over volcanoes, luxury wellness retreat",
      },
    },
    transportation: {
      budget: {
        daily: 6,
        description: "Scooter rental with helmets or short Gojek/Grab rides",
      },
      moderate: {
        daily: 22,
        description: "Grab rides and dedicated full-day car hire with an English-speaking driver",
      },
      luxury: {
        daily: 60,
        description: "Private luxury SUV with dedicated driver on call throughout the stay",
      },
    },
    dailyTotals: {
      budget: 54,
      moderate: 180,
      luxury: 665,
    },
    highlights: ["Ubud Monkey Forest", "Uluwatu Temple", "Tegallalang Rice Terraces", "Seminyak Beach"],
  },
  {
    id: "new-york",
    name: "New York",
    country: "USA",
    region: "North America",
    tagline: "The electrifying metropolis of Broadway, iconic skylines, and endless cultural energy.",
    imageUrl: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=1170&auto=format&fit=crop",
    currency: "USD",
    flightRange: {
      min: 300,
      max: 750,
      description: "Domestic/transatlantic round-trip into JFK, LGA, or EWR",
    },
    accommodation: {
      budget: {
        nightly: 85,
        label: "Budget Pods & Outer-Borough Stays",
        description: "Micro-hotels, POD rooms, or stays in Queens/Brooklyn with easy subway access",
      },
      moderate: {
        nightly: 240,
        label: "Midtown & Downtown Boutique Hotels",
        description: "Modern hotels in Manhattan (Chelsea, SoHo, Midtown) with good transit links",
      },
      luxury: {
        nightly: 650,
        label: "5★ Landmark Manhattan Hotels",
        description: "Historic luxury at The Plaza, The Carlyle, or sleek Hudson Yards penthouses",
      },
    },
    food: {
      budget: {
        daily: 35,
        description: "Classic dollar-slices, street halal carts, bagel shops, Chinatown dumplings",
      },
      moderate: {
        daily: 85,
        description: "Trendy neighborhood gastropubs, Italian trattorias, cocktail lounges",
      },
      luxury: {
        daily: 220,
        description: "Multi-course Michelin dining (Le Bernardin, Eleven Madison Park, craft omakase)",
      },
    },
    activities: {
      budget: {
        daily: 20,
        description: "Central Park walks, High Line, Staten Island Ferry views, Brooklyn Bridge",
      },
      moderate: {
        daily: 60,
        description: "Summit One Vanderbilt / Top of the Rock, Met Museum, 9/11 Memorial",
      },
      luxury: {
        daily: 175,
        description: "Premium Broadway orchestra seats, private helicopter harbor tour, VIP museum access",
      },
    },
    transportation: {
      budget: {
        daily: 7,
        description: "OMNY contactless subway & bus taps ($2.90 per ride) and walking",
      },
      moderate: {
        daily: 25,
        description: "Subway combination with occasional yellow taxi or Uber across boroughs",
      },
      luxury: {
        daily: 90,
        description: "Dedicated black car service and private airport transfers",
      },
    },
    dailyTotals: {
      budget: 147,
      moderate: 410,
      luxury: 1135,
    },
    highlights: ["Central Park", "Times Square", "Broadway", "Empire State Building"],
  },
  {
    id: "london",
    name: "London",
    country: "UK",
    region: "Europe",
    tagline: "Timeless royalty, historic landmarks, world-leading theatre, and buzzing pub culture.",
    imageUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=1170&auto=format&fit=crop",
    currency: "USD",
    flightRange: {
      min: 480,
      max: 920,
      description: "Round-trip flights into Heathrow (LHR) or Gatwick (LGW)",
    },
    accommodation: {
      budget: {
        nightly: 60,
        label: "Hostels & Zone 2-3 Inns",
        description: "Modern pod hostels or traditional B&Bs along underground lines",
      },
      moderate: {
        nightly: 180,
        label: "Central Boutique & Heritage Hotels",
        description: "Characterful boutique hotels in Bloomsbury, Covent Garden, or Kensington",
      },
      luxury: {
        nightly: 580,
        label: "5★ Mayfair & Westminster Hotels",
        description: "The Savoy, Claridge's, or The Ritz with world-renowned afternoon tea",
      },
    },
    food: {
      budget: {
        daily: 28,
        description: "Borough Market snacks, fish & chip shops, bakery meal deals, and local curry houses",
      },
      moderate: {
        daily: 68,
        description: "Traditional English gastro-pubs, Indian dining in Dishoom, Italian trattorias",
      },
      luxury: {
        daily: 175,
        description: "Fine dining in Mayfair, high-end afternoon tea, riverside tasting menus",
      },
    },
    activities: {
      budget: {
        daily: 15,
        description: "Free entry to the British Museum, National Gallery, Tate Modern, Royal Parks",
      },
      moderate: {
        daily: 45,
        description: "Tower of London, London Eye, Westminster Abbey, Churchill War Rooms",
      },
      luxury: {
        daily: 135,
        description: "West End musical premium seats, private Beefeater tour, Thames luxury dining cruise",
      },
    },
    transportation: {
      budget: {
        daily: 10,
        description: "London Underground (Tube) and double-decker buses using contactless cap",
      },
      moderate: {
        daily: 22,
        description: "Daily Tube cap combined with Thames Clipper river bus and occasional Black Cab",
      },
      luxury: {
        daily: 75,
        description: "Private executive chauffeured vehicles and private airport transfers",
      },
    },
    dailyTotals: {
      budget: 113,
      moderate: 315,
      luxury: 965,
    },
    highlights: ["Big Ben & Westminster", "Tower of London", "British Museum", "London Eye"],
  },
  {
    id: "tokyo",
    name: "Tokyo",
    country: "Japan",
    region: "Asia",
    tagline: "Futuristic neon skyscrapers alongside ancient shrines and world-renowned gastronomy.",
    imageUrl: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1074&auto=format&fit=crop",
    currency: "USD",
    flightRange: {
      min: 650,
      max: 1350,
      description: "Round-trip international flight into Haneda (HND) or Narita (NRT)",
    },
    accommodation: {
      budget: {
        nightly: 42,
        label: "Capsule Hotels & Business Inns",
        description: "Immaculate design capsules, manga cafes, or compact business hotels",
      },
      moderate: {
        nightly: 145,
        label: "Comfortable Western & Ryokan Hotels",
        description: "Modern hotels near Shinjuku, Shibuya, or traditional ryokan in Asakusa",
      },
      luxury: {
        nightly: 520,
        label: "5★ High-Rise Hotels & Luxury Ryokan",
        description: "Aman Tokyo, Park Hyatt, or Hoshinoya with Mt. Fuji skyline views",
      },
    },
    food: {
      budget: {
        daily: 22,
        description: "Ramen shops (Ichiran), conveyor belt sushi, konbini (7-Eleven/Lawson) onigiri",
      },
      moderate: {
        daily: 55,
        description: "Izakaya dining with draft beers, tonkatsu sets, tempura, wagyu beef spots",
      },
      luxury: {
        daily: 180,
        description: "Ginza omakase sushi, Kobe beef teppanyaki, Kaiseki multi-course dinners",
      },
    },
    activities: {
      budget: {
        daily: 12,
        description: "Senso-ji Temple, Meiji Shrine, Shibuya Crossing, Ueno Park strolls",
      },
      moderate: {
        daily: 35,
        description: "teamLab Planets/Borderless digital art, Tokyo Skytree, Shibuya Sky observation",
      },
      luxury: {
        daily: 120,
        description: "Private tea ceremony, custom kimono fitting, helicopter night flight over Tokyo",
      },
    },
    transportation: {
      budget: {
        daily: 8,
        description: "Suica / Pasmo IC card for Tokyo Metro and JR Yamanote Line trains",
      },
      moderate: {
        daily: 18,
        description: "Tokyo Subway 72-hour tourist pass plus Shinkansen regional short trips",
      },
      luxury: {
        daily: 65,
        description: "Private taxi transfers and first-class bullet train reservations",
      },
    },
    dailyTotals: {
      budget: 84,
      moderate: 253,
      luxury: 885,
    },
    highlights: ["Shibuya Crossing", "Senso-ji Temple", "teamLab Planets", "Tokyo Skytree"],
  },
  {
    id: "dubai",
    name: "Dubai",
    country: "UAE",
    region: "Middle East",
    tagline: "Futuristic desert luxury, monumental architecture, gold souks, and opulent shopping.",
    imageUrl: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1170&auto=format&fit=crop",
    currency: "USD",
    flightRange: {
      min: 550,
      max: 1100,
      description: "Direct round-trip flights into Dubai International Airport (DXB)",
    },
    accommodation: {
      budget: {
        nightly: 50,
        label: "Deira & Old Dubai Hotels",
        description: "Clean city hotels in Deira, Bur Dubai, or Al Barsha near metro stops",
      },
      moderate: {
        nightly: 165,
        label: "Dubai Marina & Downtown Hotels",
        description: "4-star hotels with pools in Dubai Marina, JBR, or Business Bay",
      },
      luxury: {
        nightly: 590,
        label: "Palm Jumeirah & Burj Al Arab Stays",
        description: "Iconic beach resorts on The Palm or ultra-luxury desert oasis pavilions",
      },
    },
    food: {
      budget: {
        daily: 25,
        description: "Shawarma stalls, Lebanese street cafes, authentic Indian curries in Old Dubai",
      },
      moderate: {
        daily: 65,
        description: "Marina waterfront dining, international buffets, modern Middle Eastern bistros",
      },
      luxury: {
        daily: 195,
        description: "Celebrity chef restaurants (Nobu, Zuma, Gordon Ramsay) with fountain views",
      },
    },
    activities: {
      budget: {
        daily: 15,
        description: "Dubai Mall fountains, Dubai Frame exterior, gold & spice souk exploration, Jumeirah beach",
      },
      moderate: {
        daily: 55,
        description: "Burj Khalifa 'At the Top' ticket, desert safari with BBQ dinner & dune bashing",
      },
      luxury: {
        daily: 160,
        description: "Private yacht charter around Marina, Burj Al Arab private tea, desert hot air balloon",
      },
    },
    transportation: {
      budget: {
        daily: 7,
        description: "Dubai Metro (Nol Card) and abras across Dubai Creek (1 AED per ride)",
      },
      moderate: {
        daily: 22,
        description: "Comfortable Careem / Uber rides and Metro Gold Class cabins",
      },
      luxury: {
        daily: 75,
        description: "Private luxury chauffeur service (Lexus/Tesla) on demand",
      },
    },
    dailyTotals: {
      budget: 97,
      moderate: 307,
      luxury: 1020,
    },
    highlights: ["Burj Khalifa", "Dubai Mall & Fountain", "Palm Jumeirah", "Desert Safari"],
  },
  {
    id: "rome",
    name: "Rome",
    country: "Italy",
    region: "Europe",
    tagline: "The Eternal City of ancient gladiators, Renaissance wonders, gelato, and baroque piazzas.",
    imageUrl: "https://plus.unsplash.com/premium_photo-1675975678457-d70708bf77c8?q=80&w=1170&auto=format&fit=crop",
    currency: "USD",
    flightRange: {
      min: 480,
      max: 950,
      description: "Round-trip flights into Rome Fiumicino (FCO)",
    },
    accommodation: {
      budget: {
        nightly: 48,
        label: "B&Bs & Termini Hostels",
        description: "Central hostels or cozy guesthouses near Roma Termini station",
      },
      moderate: {
        nightly: 150,
        label: "Historic Center Boutique Hotels",
        description: "Boutique hotels near Piazza Navona, Campo de' Fiori, or Trastevere",
      },
      luxury: {
        nightly: 510,
        label: "5★ Palazzos & Luxury Spas",
        description: "Grand historic palazzos near the Spanish Steps with private rooftop terraces",
      },
    },
    food: {
      budget: {
        daily: 26,
        description: "Pizza al taglio (by the slice), suppli, paninis, and authentic artisan gelato",
      },
      moderate: {
        daily: 60,
        description: "Trastevere trattorias for carbonara, cacio e pepe, carafes of house wine",
      },
      luxury: {
        daily: 165,
        description: "Fine dining overlooking the Colosseum, gourmet tasting menus, vintage Brunello",
      },
    },
    activities: {
      budget: {
        daily: 16,
        description: "Pantheon, Trevi Fountain, Spanish Steps, Villa Borghese gardens",
      },
      moderate: {
        daily: 48,
        description: "Colosseum, Roman Forum & Palatine Hill skip-the-line, Vatican Museums & Sistine Chapel",
      },
      luxury: {
        daily: 140,
        description: "Private after-hours Vatican access, exclusive Colosseum underground night tour",
      },
    },
    transportation: {
      budget: {
        daily: 6,
        description: "Rome Metro & ATAC bus single tickets (€1.50) plus walking historic streets",
      },
      moderate: {
        daily: 18,
        description: "72-hour transit passes and occasional taxi to Trastevere or Vatican City",
      },
      luxury: {
        daily: 70,
        description: "Private Mercedes car service and direct airport transfers",
      },
    },
    dailyTotals: {
      budget: 96,
      moderate: 276,
      luxury: 885,
    },
    highlights: ["Colosseum", "Vatican City & Sistine Chapel", "Trevi Fountain", "Pantheon"],
  },
  {
    id: "switzerland",
    name: "Switzerland",
    country: "Switzerland",
    region: "Europe",
    tagline: "Majestic snow-capped Alpine peaks, pristine turquoise lakes, and scenic mountain trains.",
    imageUrl: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=1170&auto=format&fit=crop",
    currency: "USD",
    flightRange: {
      min: 520,
      max: 1050,
      description: "Round-trip flights into Zurich (ZRH) or Geneva (GVA)",
    },
    accommodation: {
      budget: {
        nightly: 75,
        label: "Mountain Hostels & Alpine Cabins",
        description: "Scenic youth hostels in Interlaken or traditional alpine mountain huts",
      },
      moderate: {
        nightly: 220,
        label: "Charming Alpine Chalets & City Hotels",
        description: "Classic Swiss wooden chalets in Grindelwald, Zermatt, or Lucerne",
      },
      luxury: {
        nightly: 680,
        label: "5★ Grand Alpine & Lakefront Spas",
        description: "Luxury resorts with infinity pools facing the Matterhorn or Lake Geneva",
      },
    },
    food: {
      budget: {
        daily: 38,
        description: "Supermarket meals (Coop / Migros), bakery sandwiches, traditional Swiss pretzels",
      },
      moderate: {
        daily: 85,
        description: "Fondue chalets, raclette bistros, local sausages with rosti, Swiss chocolate",
      },
      luxury: {
        daily: 210,
        description: "Gourmet mountain-peak panoramic dining and luxury hotel restaurants",
      },
    },
    activities: {
      budget: {
        daily: 22,
        description: "Breathtaking lake strolls, mountain hiking trails, old town exploration",
      },
      moderate: {
        daily: 75,
        description: "Jungfraujoch 'Top of Europe' or Gornergrat train, Lake Lucerne paddle steamer",
      },
      luxury: {
        daily: 190,
        description: "Private glacier helicopter flight, tandem paragliding over Lauterbrunnen waterfalls",
      },
    },
    transportation: {
      budget: {
        daily: 25,
        description: "Swiss Half Fare Card with regional trains and mountain buses",
      },
      moderate: {
        daily: 55,
        description: "Swiss Travel Pass (unlimited trains, boats, panoramic routes, and museum entries)",
      },
      luxury: {
        daily: 110,
        description: "Glacier Express Excellence Class and private scenic luxury transfers",
      },
    },
    dailyTotals: {
      budget: 160,
      moderate: 435,
      luxury: 1190,
    },
    highlights: ["Matterhorn in Zermatt", "Jungfraujoch", "Lake Lucerne", "Lauterbrunnen Valley"],
  },
];

export function parseDurationToDays(duration?: string | number): number | null {
  if (!duration) return null;
  if (typeof duration === "number") return duration;
  const match = duration.match(/(\d+)\s*(day|night)/i);
  if (match) return parseInt(match[1], 10);
  if (/week/i.test(duration)) {
    const weekMatch = duration.match(/(\d+)\s*week/i);
    return weekMatch ? parseInt(weekMatch[1], 10) * 7 : 7;
  }
  const anyNum = duration.match(/\d+/);
  return anyNum ? parseInt(anyNum[0], 10) : null;
}

export function getDestinationPricing(
  destinationName?: string | null
): DestinationPricing {
  if (!destinationName || !destinationName.trim()) {
    return POPULAR_DESTINATIONS_PRICING[0];
  }

  const query = destinationName.toLowerCase().trim();

  // Try exact or partial match with popular destinations
  const found = POPULAR_DESTINATIONS_PRICING.find((d) => {
    const nameMatch = d.name.toLowerCase().includes(query) || query.includes(d.name.toLowerCase());
    const countryMatch = d.country.toLowerCase().includes(query) || query.includes(d.country.toLowerCase());
    const idMatch = d.id.toLowerCase() === query;
    return nameMatch || countryMatch || idMatch;
  });

  if (found) return found;

  // Custom destination: generate consistent realistic estimates
  const cleanName = destinationName.split(",")[0].trim();
  const countryGuess = destinationName.includes(",") ? destinationName.split(",")[1].trim() : "International";

  return {
    id: cleanName.toLowerCase().replace(/\s+/g, "-"),
    name: cleanName,
    country: countryGuess,
    region: "Global Destination",
    tagline: `Curated travel and expense estimates for your unforgettable journey to ${cleanName}.`,
    imageUrl: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1035&auto=format&fit=crop",
    currency: "USD",
    flightRange: {
      min: 480,
      max: 1050,
      description: `Estimated round-trip airfare to ${cleanName} from major hubs`,
    },
    accommodation: {
      budget: {
        nightly: 45,
        label: "Hostels & Budget Stays",
        description: `Affordable guesthouses, clean hostels, and budget-friendly rentals in ${cleanName}`,
      },
      moderate: {
        nightly: 155,
        label: "3-4★ Boutique Hotels",
        description: `Comfortable, well-rated boutique hotels situated near city center attractions`,
      },
      luxury: {
        nightly: 480,
        label: "5★ Luxury Hotels & Resorts",
        description: `Premium five-star luxury suites, resorts with full concierge and wellness amenities`,
      },
    },
    food: {
      budget: {
        daily: 25,
        description: "Local markets, authentic street food stalls, bakeries, and casual quick bites",
      },
      moderate: {
        daily: 65,
        description: "Sit-down local restaurants, popular cafes, and traditional culinary experiences",
      },
      luxury: {
        daily: 170,
        description: "Fine dining establishments, chef tasting menus, and scenic waterfront tables",
      },
    },
    activities: {
      budget: {
        daily: 15,
        description: "Self-guided walking tours, scenic viewpoints, public parks, and historic squares",
      },
      moderate: {
        daily: 45,
        description: "Top museum entrance tickets, popular landmark tours, and guided walking excursions",
      },
      luxury: {
        daily: 135,
        description: "Private VIP guided tours, exclusive cultural access, and bespoke local experiences",
      },
    },
    transportation: {
      budget: {
        daily: 8,
        description: "Public metro, city buses, trams, and enjoyable neighborhood walking",
      },
      moderate: {
        daily: 20,
        description: "Local transit passes combined with on-demand rideshare or local taxis",
      },
      luxury: {
        daily: 70,
        description: "Dedicated private chauffeured vehicles and airport transfer service",
      },
    },
    dailyTotals: {
      budget: 93,
      moderate: 285,
      luxury: 855,
    },
    highlights: [`Historic ${cleanName} Center`, "Local Cultural Landmarks", "Scenic Viewpoints", "Culinary Highlights"],
  };
}

export interface TripCostBreakdown {
  days: number;
  isDailyOnly: boolean;
  flightEstimate: number;
  flightRangeText: string;
  stayTotal: number;
  foodTotal: number;
  activitiesTotal: number;
  transportTotal: number;
  dailyTotal: number;
  grandTotal: number;
  selectedTier: "budget" | "moderate" | "luxury";
}

export function calculateTripCostBreakdown(
  pricing: DestinationPricing,
  duration?: string | number | null,
  budgetPreference?: string | null
): TripCostBreakdown {
  const days = parseDurationToDays(duration || undefined);
  const isDailyOnly = !days || days <= 0;
  const numDays = days && days > 0 ? days : 1;

  // Determine budget tier
  let tier: "budget" | "moderate" | "luxury" = "moderate";
  if (budgetPreference) {
    const b = budgetPreference.toLowerCase();
    if (b.includes("cheap") || b.includes("low") || b.includes("budget")) {
      tier = "budget";
    } else if (b.includes("lux") || b.includes("high") || b.includes("premium")) {
      tier = "luxury";
    }
  }

  const stayNightly = pricing.accommodation[tier].nightly;
  const foodDaily = pricing.food[tier].daily;
  const activitiesDaily = pricing.activities[tier].daily;
  const transportDaily = pricing.transportation[tier].daily;

  const dailyTotal = stayNightly + foodDaily + activitiesDaily + transportDaily;
  const flightAvg = Math.round((pricing.flightRange.min + pricing.flightRange.max) / 2);

  const stayTotal = stayNightly * numDays;
  const foodTotal = foodDaily * numDays;
  const activitiesTotal = activitiesDaily * numDays;
  const transportTotal = transportDaily * numDays;

  const grandTotal = isDailyOnly ? dailyTotal : flightAvg + dailyTotal * numDays;

  return {
    days: numDays,
    isDailyOnly,
    flightEstimate: flightAvg,
    flightRangeText: `$${pricing.flightRange.min} - $${pricing.flightRange.max}`,
    stayTotal,
    foodTotal,
    activitiesTotal,
    transportTotal,
    dailyTotal,
    grandTotal,
    selectedTier: tier,
  };
}
