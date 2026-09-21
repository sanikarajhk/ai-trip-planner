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
  airportRoundTrip?: number;
  description: string;
}

export interface DestinationPricing {
  id: string;
  name: string;
  country: string;
  region: string;
  tagline: string;
  imageUrl: string;
  currency: "INR";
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

export function formatINR(amount: number): string {
  if (isNaN(amount) || amount === null || amount === undefined) return "0";
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.round(amount));
}

export const POPULAR_DESTINATIONS_PRICING: DestinationPricing[] = [
  {
    id: "paris",
    name: "Paris",
    country: "France",
    region: "Europe",
    tagline: "The City of Light, world-class art, fashion, and romantic culinary gems.",
    imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1170&auto=format&fit=crop",
    currency: "INR",
    flightRange: {
      min: 48000,
      max: 78000,
      description: "Typical round-trip flight per passenger from major Indian hubs into Paris (CDG)",
    },
    accommodation: {
      budget: {
        nightly: 4800,
        label: "Hostels & Budget Stays",
        description: "Cozy hostels or private budget rooms in peripheral arrondissements",
      },
      moderate: {
        nightly: 15500,
        label: "3-4★ Boutique Hotels",
        description: "Charming boutique stays in central areas like Le Marais or Latin Quarter",
      },
      luxury: {
        nightly: 52000,
        label: "5★ Palace Hotels",
        description: "Iconic luxury hotels overlooking the Eiffel Tower or Tuileries Garden",
      },
    },
    food: {
      budget: {
        daily: 2000,
        description: "Fresh bakeries, street crepes, falafel on Rue des Rosiers, and grocery markets",
      },
      moderate: {
        daily: 5000,
        description: "Classic Parisian bistros, sidewalk cafes, wine bars with prix-fixe menus",
      },
      luxury: {
        daily: 14000,
        description: "Michelin-starred dining, river cruise gourmet dinners, premium wine pairings",
      },
    },
    activities: {
      budget: {
        daily: 800,
        description: "Free city strolls, Sacré-Cœur exterior, Jardin du Luxembourg, select museum passes",
      },
      moderate: {
        daily: 2200,
        description: "Top museum entry (Louvre, Musée d'Orsay), Eiffel Tower, and free historic walks",
      },
      luxury: {
        daily: 8500,
        description: "Private museum curator tours, Palais Garnier opera box, Moulin Rouge VIP seating",
      },
    },
    transportation: {
      budget: {
        daily: 700,
        airportRoundTrip: 3500,
        description: "Navigo Easy card, metro, RER, and extensive walking along the Seine",
      },
      moderate: {
        daily: 1000,
        airportRoundTrip: 5000,
        description: "Unlimited central metro/bus passes plus shared round-trip airport taxi",
      },
      luxury: {
        daily: 4500,
        airportRoundTrip: 12000,
        description: "Private chauffeur service, dedicated airport transfers, and premium taxis",
      },
    },
    dailyTotals: {
      budget: 8300,
      moderate: 23700,
      luxury: 79000,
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
    currency: "INR",
    flightRange: {
      min: 24000,
      max: 42000,
      description: "Round-trip international flight per passenger into Denpasar (DPS)",
    },
    accommodation: {
      budget: {
        nightly: 1800,
        label: "Guest Houses & Homestays",
        description: "Clean Balinese homestays or surf hostels with pool and breakfast",
      },
      moderate: {
        nightly: 6500,
        label: "Private Pool Villas & Boutique Resorts",
        description: "Stunning private pool villas in Ubud or trendy Canggu hotels",
      },
      luxury: {
        nightly: 28000,
        label: "Ultra-Luxury Cliffside Resorts",
        description: "World-renowned clifftop retreats in Uluwatu or five-star jungle sanctuaries",
      },
    },
    food: {
      budget: {
        daily: 900,
        description: "Authentic local warungs (Nasi Goreng, Mie Goreng, fresh coconut water)",
      },
      moderate: {
        daily: 2600,
        description: "Organic health cafes, beachfront seafood grills, smoothie bowls, and cocktails",
      },
      luxury: {
        daily: 8500,
        description: "High-end cliffside sunset dining, chef tasting menus, and private beach dinners",
      },
    },
    activities: {
      budget: {
        daily: 800,
        description: "Temple visits (Tanah Lot, Uluwatu), beach sunsets, Campuhan Ridge Walk",
      },
      moderate: {
        daily: 2800,
        description: "Mount Batur sunrise trek, surf lessons, spa day, and Nusa Penida island tour",
      },
      luxury: {
        daily: 9500,
        description: "Private catamaran charter, helicopter tour over volcanoes, luxury wellness retreat",
      },
    },
    transportation: {
      budget: {
        daily: 450,
        airportRoundTrip: 1500,
        description: "Scooter rental with helmets or short Gojek/Grab rides",
      },
      moderate: {
        daily: 1800,
        airportRoundTrip: 2500,
        description: "Grab rides and dedicated full-day car hire with an English-speaking driver",
      },
      luxury: {
        daily: 4800,
        airportRoundTrip: 5000,
        description: "Private luxury SUV with dedicated driver on call throughout the stay",
      },
    },
    dailyTotals: {
      budget: 3950,
      moderate: 13700,
      luxury: 50800,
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
    currency: "INR",
    flightRange: {
      min: 65000,
      max: 110000,
      description: "Round-trip transatlantic flight per passenger into JFK, LGA, or EWR",
    },
    accommodation: {
      budget: {
        nightly: 7000,
        label: "Budget Pods & Outer-Borough Stays",
        description: "Micro-hotels, POD rooms, or stays in Queens/Brooklyn with easy subway access",
      },
      moderate: {
        nightly: 20000,
        label: "Midtown & Downtown Boutique Hotels",
        description: "Modern hotels in Manhattan (Chelsea, SoHo, Midtown) with good transit links",
      },
      luxury: {
        nightly: 65000,
        label: "5★ Landmark Manhattan Hotels",
        description: "Historic luxury at The Plaza, The Carlyle, or sleek Hudson Yards penthouses",
      },
    },
    food: {
      budget: {
        daily: 3200,
        description: "Iconic NY dollar slices, bagel delis, street food carts, Chinatown dumplings",
      },
      moderate: {
        daily: 8500,
        description: "Classic NYC diners, trendy West Village bistros, rooftop cocktail lounges",
      },
      luxury: {
        daily: 22000,
        description: "Multi-course Michelin tasting menus, upscale Tribeca omakase, rooftop caviar",
      },
    },
    activities: {
      budget: {
        daily: 1500,
        description: "Central Park strolls, High Line, Staten Island Ferry skyline views, Brooklyn Bridge",
      },
      moderate: {
        daily: 4500,
        description: "Empire State Building / Top of the Rock, 9/11 Memorial, MoMA, Statue of Liberty ferry",
      },
      luxury: {
        daily: 14000,
        description: "Broadway front-orchestra seats, private helicopter tour, VIP museum tours",
      },
    },
    transportation: {
      budget: {
        daily: 800,
        airportRoundTrip: 2500,
        description: "MTA Subway 7-day unlimited OMNY rides and walking Manhattan grids",
      },
      moderate: {
        daily: 2200,
        airportRoundTrip: 6500,
        description: "Subway combination with iconic yellow taxi cabs and Lyft/Uber",
      },
      luxury: {
        daily: 7000,
        airportRoundTrip: 16000,
        description: "Private chauffeur town car service and luxury black SUV airport transfers",
      },
    },
    dailyTotals: {
      budget: 12500,
      moderate: 35200,
      luxury: 108000,
    },
    highlights: ["Times Square", "Central Park", "Statue of Liberty", "Broadway Theatre District"],
  },
  {
    id: "london",
    name: "London",
    country: "United Kingdom",
    region: "Europe",
    tagline: "Historic royalty, West End theatre magic, and grand Victorian parks along the Thames.",
    imageUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=1170&auto=format&fit=crop",
    currency: "INR",
    flightRange: {
      min: 48000,
      max: 80000,
      description: "Direct/connecting round-trip flights per passenger into Heathrow (LHR) or Gatwick (LGW)",
    },
    accommodation: {
      budget: {
        nightly: 5500,
        label: "Modern Hostels & Zone 2 Inns",
        description: "Design-forward hostels in Shoreditch or friendly inns in Greenwich / Paddington",
      },
      moderate: {
        nightly: 16500,
        label: "Central Boutique 4★ Hotels",
        description: "Chic townhouses in Kensington, Bloomsbury, or vibrant Covent Garden hotels",
      },
      luxury: {
        nightly: 55000,
        label: "Historic 5★ Mayfair Luxury",
        description: "Legendary British luxury at The Savoy, Claridge's, or The Ritz London",
      },
    },
    food: {
      budget: {
        daily: 2800,
        description: "Borough Market street food, cozy pub roasts, bakery treats, fish & chips counters",
      },
      moderate: {
        daily: 7000,
        description: "Classic gastropubs, Soho international bistros, traditional afternoon tea",
      },
      luxury: {
        daily: 18500,
        description: "Michelin-starred dining in Mayfair, Champagne high tea at The Ritz",
      },
    },
    activities: {
      budget: {
        daily: 1200,
        description: "British Museum, National Gallery, Tate Modern, Hyde Park, changing of the guard",
      },
      moderate: {
        daily: 3800,
        description: "Tower of London, London Eye, Westminster Abbey, Churchill War Rooms",
      },
      luxury: {
        daily: 12000,
        description: "West End premium stalls tickets, private Royal palace tour, River Thames private boat",
      },
    },
    transportation: {
      budget: {
        daily: 850,
        airportRoundTrip: 2500,
        description: "Oyster card / Contactless daily cap for London Underground (Tube) Zones 1-2",
      },
      moderate: {
        daily: 2000,
        airportRoundTrip: 5500,
        description: "Tube, iconic red double-decker buses, and occasional black cab ride",
      },
      luxury: {
        daily: 6500,
        airportRoundTrip: 14000,
        description: "Private chauffeured Mercedes-Benz and executive airport transfers",
      },
    },
    dailyTotals: {
      budget: 10400,
      moderate: 29300,
      luxury: 92000,
    },
    highlights: ["Big Ben & Parliament", "Tower Bridge", "British Museum", "London Eye"],
  },
  {
    id: "tokyo",
    name: "Tokyo",
    country: "Japan",
    region: "Asia",
    tagline: "Ultra-modern neon metropolis blended seamlessly with serene ancient shrines.",
    imageUrl: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1188&auto=format&fit=crop",
    currency: "INR",
    flightRange: {
      min: 42000,
      max: 68000,
      description: "Round-trip flights per passenger into Haneda (HND) or Narita (NRT)",
    },
    accommodation: {
      budget: {
        nightly: 3800,
        label: "Futuristic Capsule Pods & APA Hotels",
        description: "Clean, high-tech capsule hotels or compact business hotels in Asakusa / Ueno",
      },
      moderate: {
        nightly: 12500,
        label: "3-4★ Shibuya / Shinjuku City Hotels",
        description: "Modern hotels steps from major railway stations and vibrant entertainment hubs",
      },
      luxury: {
        nightly: 42000,
        label: "5★ High-Rise Skyline Suites",
        description: "Palatial skyline hotels with panoramic Fuji views, luxury onsens, and top spas",
      },
    },
    food: {
      budget: {
        daily: 1800,
        description: "Ramen ticket bars, conveyor belt sushi, fresh 7-Eleven onigiri, yakitori alleys",
      },
      moderate: {
        daily: 4800,
        description: "Traditional Izakayas, tonkatsu houses, fresh Tsukiji fish market sashimi sets",
      },
      luxury: {
        daily: 15000,
        description: "Multi-course Kaiseki, A5 Wagyu teppanyaki, exclusive Michelin-starred omakase",
      },
    },
    activities: {
      budget: {
        daily: 1000,
        description: "Sensō-ji Temple, Meiji Shrine, Shibuya Crossing, Ueno Park, historic gardens",
      },
      moderate: {
        daily: 3200,
        description: "teamLab Planets immersive art, Tokyo Skytree, Shibuya Sky observation, tea ceremony",
      },
      luxury: {
        daily: 10500,
        description: "Private samurai sword experience, VIP sumo tournament seats, private city guide",
      },
    },
    transportation: {
      budget: {
        daily: 600,
        airportRoundTrip: 3000,
        description: "Tokyo Metro 24/48-hour tourist subway passes and Yamanote loop line",
      },
      moderate: {
        daily: 1500,
        airportRoundTrip: 5500,
        description: "Suica / Pasmo IC card for metro, JR trains, plus occasional local taxi",
      },
      luxury: {
        daily: 5500,
        airportRoundTrip: 18000,
        description: "Dedicated private executive van with driver and Shinkansen green-car passes",
      },
    },
    dailyTotals: {
      budget: 7200,
      moderate: 22000,
      luxury: 73000,
    },
    highlights: ["Shibuya Sky & Crossing", "Sensō-ji Temple", "teamLab Planets", "Mount Fuji Day Trip"],
  },
  {
    id: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    region: "Middle East",
    tagline: "Futuristic city of soaring skyscrapers, luxury shopping, and golden desert dunes.",
    imageUrl: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1170&auto=format&fit=crop",
    currency: "INR",
    flightRange: {
      min: 18000,
      max: 32000,
      description: "Direct round-trip flights per passenger into Dubai International (DXB)",
    },
    accommodation: {
      budget: {
        nightly: 4200,
        label: "Modern City 3★ Hotels",
        description: "Comfortable city hotels in Deira or Al Barsha near metro stations",
      },
      moderate: {
        nightly: 13500,
        label: "4★ Downtown & Marina Hotels",
        description: "Stylish waterfront hotels in Dubai Marina or high-rises near Downtown",
      },
      luxury: {
        nightly: 46000,
        label: "5★ Palm Jumeirah & Beach Resorts",
        description: "Ultra-luxury resorts like Atlantis The Royal, Jumeirah Al Naseem, or Burj Al Arab",
      },
    },
    food: {
      budget: {
        daily: 1800,
        description: "Authentic shawarma, Pakistani/Indian grills in Karama, casual food court bites",
      },
      moderate: {
        daily: 5200,
        description: "Marina promenade dining, Lebanese mezze feasts, beach club lunches",
      },
      luxury: {
        daily: 15000,
        description: "Celebrity chef restaurants (Nobu, Zuma, Gordon Ramsay), rooftop fine dining",
      },
    },
    activities: {
      budget: {
        daily: 1200,
        description: "Dubai Frame, Gold and Spice Souks, Abra boat rides on Dubai Creek",
      },
      moderate: {
        daily: 3800,
        description: "Burj Khalifa At the Top, Desert Safari with BBQ dinner & dune bashing",
      },
      luxury: {
        daily: 12000,
        description: "Private luxury yacht charter, helicopter tour of the Palm, VIP desert safari",
      },
    },
    transportation: {
      budget: {
        daily: 650,
        airportRoundTrip: 2000,
        description: "Dubai Metro red/green lines with Silver Nol card and air-conditioned buses",
      },
      moderate: {
        daily: 1800,
        airportRoundTrip: 3500,
        description: "Dubai Metro passes combined with Careem / Uber on-demand taxis",
      },
      luxury: {
        daily: 5500,
        airportRoundTrip: 9000,
        description: "Private chauffeured luxury sedan / SUV for the duration of the trip",
      },
    },
    dailyTotals: {
      budget: 7850,
      moderate: 24300,
      luxury: 78500,
    },
    highlights: ["Burj Khalifa", "The Dubai Mall & Fountains", "Desert Safari", "Palm Jumeirah"],
  },
  {
    id: "rome",
    name: "Rome",
    country: "Italy",
    region: "Europe",
    tagline: "The Eternal City: ancient gladiatorial arenas, baroque fountains, and legendary cuisine.",
    imageUrl: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1096&auto=format&fit=crop",
    currency: "INR",
    flightRange: {
      min: 45000,
      max: 72000,
      description: "Round-trip flights per passenger into Leonardo da Vinci-Fiumicino (FCO)",
    },
    accommodation: {
      budget: {
        nightly: 4500,
        label: "Traditional B&Bs & Guesthouses",
        description: "Charming B&Bs near Termini station or cozy guesthouses in Prati",
      },
      moderate: {
        nightly: 14000,
        label: "Historic Center Boutique Hotels",
        description: "Characterful boutique hotels near Piazza Navona, Pantheon, or Trastevere",
      },
      luxury: {
        nightly: 48000,
        label: "5★ Heritage Palazzos",
        description: "Opulent converted Roman palaces with private rooftop gardens and spas",
      },
    },
    food: {
      budget: {
        daily: 2400,
        description: "Pizza al taglio, espresso with cornetto, artisanal gelato, crispy supplì",
      },
      moderate: {
        daily: 6000,
        description: "Trastevere trattorias, authentic Cacio e Pepe, Carbonara, house wine carafes",
      },
      luxury: {
        daily: 15000,
        description: "Michelin-starred dining overlooking ancient monuments, fine Italian wine pairings",
      },
    },
    activities: {
      budget: {
        daily: 1000,
        description: "Trevi Fountain, Spanish Steps, Pantheon exterior, Piazza Navona, church art",
      },
      moderate: {
        daily: 3200,
        description: "Colosseum & Roman Forum skip-the-line, Vatican Museums & Sistine Chapel",
      },
      luxury: {
        daily: 10000,
        description: "Exclusive after-hours Vatican access, private chauffeured golf cart historic tour",
      },
    },
    transportation: {
      budget: {
        daily: 600,
        airportRoundTrip: 2500,
        description: "Rome Metro lines A/B, public buses, and delightful cobblestone walking",
      },
      moderate: {
        daily: 1500,
        airportRoundTrip: 4500,
        description: "Daily transit tickets plus occasional city taxis / FreeNow app rides",
      },
      luxury: {
        daily: 5000,
        airportRoundTrip: 10000,
        description: "Private Mercedes sedan transfers and dedicated chauffeur service",
      },
    },
    dailyTotals: {
      budget: 8500,
      moderate: 24700,
      luxury: 78000,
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
    currency: "INR",
    flightRange: {
      min: 50000,
      max: 85000,
      description: "Round-trip flights per passenger into Zurich (ZRH) or Geneva (GVA)",
    },
    accommodation: {
      budget: {
        nightly: 6500,
        label: "Mountain Hostels & Alpine Cabins",
        description: "Scenic youth hostels in Interlaken or traditional alpine mountain huts",
      },
      moderate: {
        nightly: 19000,
        label: "Charming Alpine Chalets & City Hotels",
        description: "Classic Swiss wooden chalets in Grindelwald, Zermatt, or Lucerne",
      },
      luxury: {
        nightly: 58000,
        label: "5★ Grand Alpine & Lakefront Spas",
        description: "Luxury resorts with infinity pools facing the Matterhorn or Lake Geneva",
      },
    },
    food: {
      budget: {
        daily: 3200,
        description: "Supermarket meals (Coop / Migros), bakery sandwiches, traditional Swiss pretzels",
      },
      moderate: {
        daily: 7500,
        description: "Fondue chalets, raclette bistros, local sausages with rosti, Swiss chocolate",
      },
      luxury: {
        daily: 18000,
        description: "Gourmet mountain-peak panoramic dining and luxury hotel restaurants",
      },
    },
    activities: {
      budget: {
        daily: 1800,
        description: "Breathtaking lake strolls, mountain hiking trails, old town exploration",
      },
      moderate: {
        daily: 6500,
        description: "Jungfraujoch 'Top of Europe' or Gornergrat train, Lake Lucerne paddle steamer",
      },
      luxury: {
        daily: 16000,
        description: "Private glacier helicopter flight, tandem paragliding over Lauterbrunnen waterfalls",
      },
    },
    transportation: {
      budget: {
        daily: 2200,
        airportRoundTrip: 2500,
        description: "Swiss Half Fare Card with regional trains and mountain buses",
      },
      moderate: {
        daily: 4800,
        airportRoundTrip: 5000,
        description: "Swiss Travel Pass (unlimited trains, boats, panoramic routes, and museum entries)",
      },
      luxury: {
        daily: 9500,
        airportRoundTrip: 12000,
        description: "Glacier Express Excellence Class and private scenic luxury transfers",
      },
    },
    dailyTotals: {
      budget: 13700,
      moderate: 37800,
      luxury: 101500,
    },
    highlights: ["Matterhorn in Zermatt", "Jungfraujoch", "Lake Lucerne", "Lauterbrunnen Valley"],
  },
  {
    id: "goa",
    name: "Goa",
    country: "India",
    region: "India (Domestic)",
    tagline: "Golden sun-kissed beaches, vibrant coastal shacks, and rich Indo-Portuguese heritage.",
    imageUrl: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1074&auto=format&fit=crop",
    currency: "INR",
    flightRange: {
      min: 5500,
      max: 11000,
      description: "Round-trip domestic flight per passenger into Dabolim (GOI) or Mopa (GOX)",
    },
    accommodation: {
      budget: {
        nightly: 1500,
        label: "Beach Shacks & Backpacker Hostels",
        description: "Social backpacker hostels or cozy beach huts in Anjuna, Vagator, or Arambol",
      },
      moderate: {
        nightly: 4800,
        label: "Boutique Heritage Villas & 4★ Resorts",
        description: "Portuguese-style boutique villas in Assagao or 4★ beachside resorts in Candolim",
      },
      luxury: {
        nightly: 22000,
        label: "5★ Beachfront Luxury Resorts",
        description: "World-class beachfront properties: Taj Exotica, W Goa, or Alila Diwa",
      },
    },
    food: {
      budget: {
        daily: 800,
        description: "Authentic Goan fish curry thali, beach shack poi bread, local bakeries",
      },
      moderate: {
        daily: 2200,
        description: "Trendy Assagao cafes, beach sunset seafood grills, craft cocktail bars",
      },
      luxury: {
        daily: 6500,
        description: "Chef-driven coastal degustation, fine dining beachfront dining, wine pairings",
      },
    },
    activities: {
      budget: {
        daily: 400,
        description: "Fort Aguada, Chapora Fort, beach exploration, Old Goa churches",
      },
      moderate: {
        daily: 1800,
        description: "Watersports combo (parasailing, jet ski), Dudhsagar falls safari, spice plantation",
      },
      luxury: {
        daily: 7000,
        description: "Private sunset yacht cruise on Mandovi river, scuba diving trip to Grand Island",
      },
    },
    transportation: {
      budget: {
        daily: 400,
        airportRoundTrip: 1200,
        description: "Activa / scooter rental with helmets and fuel",
      },
      moderate: {
        daily: 1400,
        airportRoundTrip: 2200,
        description: "Self-drive hatchback or local prepaid taxi rides",
      },
      luxury: {
        daily: 3500,
        airportRoundTrip: 5000,
        description: "Dedicated air-conditioned chauffeur-driven Innova / luxury sedan",
      },
    },
    dailyTotals: {
      budget: 3100,
      moderate: 10200,
      luxury: 39000,
    },
    highlights: ["Baga & Anjuna Beaches", "Fort Aguada", "Dudhsagar Waterfalls", "Old Goa Churches"],
  },
  {
    id: "jaipur",
    name: "Jaipur",
    country: "India",
    region: "India (Domestic)",
    tagline: "The Pink City: royal amber forts, regal palaces, and vibrant kaleidoscopic bazaars.",
    imageUrl: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1170&auto=format&fit=crop",
    currency: "INR",
    flightRange: {
      min: 4500,
      max: 9000,
      description: "Round-trip domestic flight or Vande Bharat / Express train per passenger into Jaipur",
    },
    accommodation: {
      budget: {
        nightly: 1200,
        label: "Traditional Havelis & Guesthouses",
        description: "Heritage havelis and friendly guesthouses near the Walled Pink City",
      },
      moderate: {
        nightly: 4200,
        label: "Heritage Boutique Hotels with Pool",
        description: "Restored royal mansions with traditional courtyards and rooftop restaurants",
      },
      luxury: {
        nightly: 25000,
        label: "Palace Hotels & Luxury Suites",
        description: "Living like royalty at Rambagh Palace, Jai Mahal, or Oberoi Rajvilas",
      },
    },
    food: {
      budget: {
        daily: 600,
        description: "Pyaz Kachori at Rawat, Dal Baati Churma, lassi at Lassiwala, street chaat",
      },
      moderate: {
        daily: 1600,
        description: "Rooftop heritage restaurants, traditional Rajasthani royal thali dining",
      },
      luxury: {
        daily: 5500,
        description: "Fine dining in royal palace pavilions with live classical sitar and curated menus",
      },
    },
    activities: {
      budget: {
        daily: 400,
        description: "Hawa Mahal facade, Jal Mahal view, Albert Hall museum, walking Johari Bazaar",
      },
      moderate: {
        daily: 1500,
        description: "Amber Fort composite ticket, City Palace royal quarters, Nahargarh sunset view",
      },
      luxury: {
        daily: 6500,
        description: "Private palace curator tour, hot air balloon flight over ancient forts at sunrise",
      },
    },
    transportation: {
      budget: {
        daily: 350,
        airportRoundTrip: 800,
        description: "E-rickshaws, auto rickshaws, and walking through historic Pink City gates",
      },
      moderate: {
        daily: 1100,
        airportRoundTrip: 1500,
        description: "Ola / Uber city rides and full-day air-conditioned auto hire",
      },
      luxury: {
        daily: 2800,
        airportRoundTrip: 3500,
        description: "Private air-conditioned sedan with dedicated chauffeur for all sightseeing",
      },
    },
    dailyTotals: {
      budget: 2550,
      moderate: 8400,
      luxury: 39800,
    },
    highlights: ["Amber Fort", "Hawa Mahal", "City Palace", "Nahargarh Fort Sunset"],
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

export function parseGroupSizeToCount(groupSize?: string | null): number {
  if (!groupSize || typeof groupSize !== "string") {
    // Unspecified or missing group size defaults to a single traveler (1), NEVER defaulting to 2!
    return 1;
  }

  const s = groupSize.toLowerCase().trim();
  if (!s) return 1;

  // 1. Explicit single traveler / solo indicators (including "Solo / Couple" or "Couple / Solo")
  // "Solo / Couple" represents a solo traveler selection; it must evaluate to 1 traveler, not 2.
  if (
    s.includes("solo") ||
    s.includes("just me") ||
    s.includes("myself") ||
    s.includes("single")
  ) {
    return 1;
  }

  // 2. Explicit numeric count in string (e.g. "1 traveler", "2 people", "3 adults", "4 guests")
  const numMatch = s.match(/(\d+)\s*(people|person|traveler|adult|guest|member)?/i) || s.match(/\d+/);
  if (numMatch) {
    const parsed = parseInt(numMatch[1] || numMatch[0], 10);
    if (!isNaN(parsed) && parsed > 0 && parsed <= 50) {
      return parsed;
    }
  }

  // 3. Explicit couple/pair (only if "solo" was not present)
  if (
    s.includes("couple") ||
    s.includes("partner") ||
    s.includes("pair") ||
    s.includes("two")
  ) {
    return 2;
  }

  // 4. Family groups
  if (s.includes("family")) {
    return 4;
  }

  // 5. Friends / Group
  if (s.includes("friend") || s.includes("group")) {
    return 3;
  }

  // 6. Safe baseline: 1 traveler
  return 1;
}

export function countItineraryActivities(itinerary: any): {
  total: number;
  byDay: Array<{ day: number; count: number; activities: string[] }>;
} {
  if (!itinerary || !Array.isArray(itinerary.days)) {
    return { total: 0, byDay: [] };
  }

  const byDay = itinerary.days.map((d: any, idx: number) => {
    const dayNum = typeof d.day === "number" ? d.day : idx + 1;
    const names: string[] = [];

    if (Array.isArray(d.activities) && d.activities.length > 0) {
      for (const a of d.activities) {
        const title = a?.activity || a?.name || a?.title || (typeof a === "string" ? a : "");
        if (title) names.push(title);
      }
    } else {
      const periods = ["morning", "afternoon", "evening"] as const;
      for (const p of periods) {
        const val = d[p];
        if (val) {
          const title = typeof val === "string" ? val : val.activity || val.name || val.title;
          if (title) names.push(title);
        }
      }
    }

    return {
      day: dayNum,
      count: names.length,
      activities: names,
    };
  });

  const total = byDay.reduce((sum: number, d: { count: number }) => sum + d.count, 0);
  return { total, byDay };
}

export interface ActivityCostEstimate {
  id?: string;
  name: string;
  costPerPerson: number;
  totalCost: number;
  isFree: boolean;
  source: "Known Landmark Benchmark" | "Activity Tier Estimate" | "Free Attraction";
}

// Estimates realistic INR cost for an individual activity based on landmark benchmarks and destination region
export function estimateActivityCost(
  activityName: string,
  destinationName: string,
  tier: "budget" | "moderate" | "luxury",
  travelers: number = 1
): ActivityCostEstimate {
  const cleanAct = (activityName || "").toLowerCase().trim();
  const cleanDest = (destinationName || "").toLowerCase().trim();

  // 1. Explicitly Free Landmark & Neighborhood Checks (No entry fee required)
  const isExplicitFreeSight =
    // Free Parisian landmarks & quarters
    cleanAct.includes("sacre-coeur") ||
    cleanAct.includes("sacre coeur") ||
    cleanAct.includes("sacré-cœur") ||
    cleanAct.includes("notre-dame") ||
    cleanAct.includes("notre dame") ||
    cleanAct.includes("montmartre") ||
    cleanAct.includes("champs-elysees") ||
    cleanAct.includes("champs-élysées") ||
    cleanAct.includes("champs elysees") ||
    cleanAct.includes("trocadero") ||
    cleanAct.includes("trocadéro") ||
    cleanAct.includes("tuileries") ||
    cleanAct.includes("luxembourg") ||
    cleanAct.includes("le marais") ||
    cleanAct.includes("latin quarter") ||
    cleanAct.includes("saint-germain") ||
    cleanAct.includes("saint germain") ||
    cleanAct.includes("pont alexandre") ||
    cleanAct.includes("pont neuf") ||
    cleanAct.includes("pont des arts") ||
    cleanAct.includes("champ de mars") ||
    cleanAct.includes("galeries lafayette") ||
    cleanAct.includes("pere lachaise") ||
    cleanAct.includes("père lachaise") ||
    cleanAct.includes("place des vosges") ||
    cleanAct.includes("place de la concorde") ||
    cleanAct.includes("place vendome") ||
    cleanAct.includes("place vendôme") ||
    // Free Global landmarks
    cleanAct.includes("trevi fountain") ||
    cleanAct.includes("spanish steps") ||
    cleanAct.includes("piazza navona") ||
    cleanAct.includes("pantheon exterior") ||
    cleanAct.includes("central park") ||
    cleanAct.includes("high line") ||
    cleanAct.includes("brooklyn bridge") ||
    cleanAct.includes("times square") ||
    cleanAct.includes("staten island ferry") ||
    cleanAct.includes("hyde park") ||
    cleanAct.includes("changing of the guard") ||
    cleanAct.includes("shibuya crossing") ||
    cleanAct.includes("senso-ji") ||
    cleanAct.includes("sensoji") ||
    cleanAct.includes("meiji shrine") ||
    cleanAct.includes("ueno park") ||
    cleanAct.includes("dubai fountain") ||
    cleanAct.includes("dubai marina walk") ||
    cleanAct.includes("gold souk") ||
    cleanAct.includes("spice souk") ||
    cleanAct.includes("campuhan ridge") ||
    cleanAct.includes("seminyak beach") ||
    cleanAct.includes("kuta beach") ||
    cleanAct.includes("india gate") ||
    cleanAct.includes("marine drive");

  const hasPaidOverride =
    cleanAct.includes("ticket") ||
    cleanAct.includes("summit") ||
    cleanAct.includes("museum") ||
    cleanAct.includes("cruise") ||
    cleanAct.includes("dinner") ||
    cleanAct.includes("guided tour") ||
    cleanAct.includes("cabaret") ||
    cleanAct.includes("show") ||
    cleanAct.includes("admission") ||
    cleanAct.includes("curator") ||
    cleanAct.includes("sky");

  if (isExplicitFreeSight && !hasPaidOverride) {
    return {
      name: activityName,
      costPerPerson: 0,
      totalCost: 0,
      isFree: true,
      source: "Free Attraction",
    };
  }

  // 2. Keyword detection for free attractions (parks, walks, exterior viewing, squares, beaches)
  const freeKeywords = [
    "walk",
    "stroll",
    "park",
    "garden",
    "viewpoint",
    "rooftop",
    "square",
    "piazza",
    "bridge",
    "beach",
    "exterior",
    "explore",
    "neighborhood",
    "window shopping",
    "bazaar walk",
    "ghat",
    "promenade",
    "free",
    "church",
    "cathedral",
    "basilica",
    "district",
    "quarter",
    "boulevard",
    "avenue",
    "plaza",
    "photo",
    "lookout",
    "old town",
    "historic center",
    "fountain",
    "steps",
    "monument exterior",
    "parvis",
    "temple",
    "shrine",
    "crossing",
    "street",
    "market",
    "alley",
    "neon",
  ];

  const paidExceptions = [
    "cruise",
    "ticket",
    "museum",
    "summit",
    "tower",
    "tour",
    "safari",
    "palace",
    "entry",
    "show",
    "ferry",
    "cable car",
    "scuba",
    "diving",
    "adventure",
    "dinner",
    "degustation",
    "cabaret",
    "admission",
    "skip-the-line",
    "sky",
    "observation",
    "teamlab",
  ];

  const isExplicitlyFree =
    freeKeywords.some((k) => cleanAct.includes(k)) &&
    !paidExceptions.some((k) => cleanAct.includes(k));

  if (isExplicitlyFree) {
    return {
      name: activityName,
      costPerPerson: 0,
      totalCost: 0,
      isFree: true,
      source: "Free Attraction",
    };
  }

  // 3. Specific landmark benchmarks in INR per person
  let benchmark: number | null = null;

  if (cleanAct.includes("eiffel tower") || cleanAct.includes("eiffel")) {
    // Summit elevator is €35 (~₹3,200); 2nd floor lift is €22 (~₹2,000)
    benchmark = cleanAct.includes("summit") || cleanAct.includes("top") ? 3200 : 2200;
  } else if (cleanAct.includes("louvre")) {
    benchmark = 2000; // Louvre entry ticket (€22)
  } else if (cleanAct.includes("seine") && (cleanAct.includes("cruise") || cleanAct.includes("boat"))) {
    benchmark = cleanAct.includes("dinner") ? 7500 : 1500; // Seine 1-hour cruise (€16) or gourmet dinner cruise
  } else if (cleanAct.includes("versailles")) {
    benchmark = 2400; // Palace & gardens passport (€26)
  } else if (cleanAct.includes("orsay")) {
    benchmark = 1600; // Musée d'Orsay ticket (€17)
  } else if (cleanAct.includes("sainte-chapelle") || cleanAct.includes("sainte chapelle")) {
    benchmark = 1800; // Sainte-Chapelle stained glass ticket (€20)
  } else if (cleanAct.includes("arc de triomphe")) {
    benchmark = 1500; // Rooftop access (€16)
  } else if (cleanAct.includes("catacombs")) {
    benchmark = 2600; // Paris Catacombs skip-the-line ticket (€29)
  } else if (cleanAct.includes("pompidou")) {
    benchmark = 1500; // Centre Pompidou modern art entry
  } else if (cleanAct.includes("opera garnier") || cleanAct.includes("palais garnier")) {
    benchmark = 1500; // Self-guided visit ticket
  } else if (cleanAct.includes("moulin rouge") || cleanAct.includes("cabaret") || cleanAct.includes("lido")) {
    benchmark = 11000; // Cabaret show with Champagne
  } else if (cleanAct.includes("colosseum") || cleanAct.includes("roman forum")) {
    benchmark = 2200; // Colosseum & Forum combo
  } else if (cleanAct.includes("vatican") || cleanAct.includes("sistine chapel")) {
    benchmark = 2500; // Vatican Museums & Sistine Chapel
  } else if (cleanAct.includes("london eye")) {
    benchmark = 3800; // Standard ticket
  } else if (cleanAct.includes("tower of london")) {
    benchmark = 3500; // Historic palace entry
  } else if (cleanAct.includes("burj khalifa") || cleanAct.includes("at the top")) {
    benchmark = 4200; // Level 124+125 ticket
  } else if (cleanAct.includes("desert safari")) {
    benchmark = 3500; // 4x4 dune bashing + BBQ dinner
  } else if (cleanAct.includes("museum of the future")) {
    benchmark = 3400; // General admission
  } else if (cleanAct.includes("teamlab")) {
    benchmark = 2400; // teamLab Planets entry
  } else if (cleanAct.includes("shibuya sky")) {
    benchmark = 1500; // Shibuya Sky observation deck
  } else if (cleanAct.includes("skytree")) {
    benchmark = 2000; // Tokyo Skytree deck
  } else if (cleanAct.includes("sumida") || cleanAct.includes("water bus") || (cleanAct.includes("odaiba") && cleanAct.includes("cruise"))) {
    benchmark = 1200; // Tokyo water bus to Odaiba
  } else if (cleanAct.includes("grand palace")) {
    benchmark = 1400; // Bangkok Grand Palace
  } else if (cleanAct.includes("taj mahal")) {
    benchmark = cleanDest.includes("india") ? 250 : 1100;
  } else if (cleanAct.includes("amber fort")) {
    benchmark = 500;
  } else if (cleanAct.includes("scuba") || cleanAct.includes("water sports")) {
    benchmark = 3200;
  } else if (cleanAct.includes("disney") || cleanAct.includes("universal")) {
    benchmark = 8500;
  } else if (cleanAct.includes("broadway")) {
    benchmark = 10000;
  } else if (cleanAct.includes("empire state") || cleanAct.includes("summit one")) {
    benchmark = 4000;
  }

  if (benchmark !== null) {
    return {
      name: activityName,
      costPerPerson: benchmark,
      totalCost: benchmark * travelers,
      isFree: false,
      source: "Known Landmark Benchmark",
    };
  }

  // 4. Fallback per-activity cost based on activity type and region
  const isDomestic =
    cleanDest.includes("india") ||
    cleanDest.includes("goa") ||
    cleanDest.includes("jaipur") ||
    cleanDest.includes("kerala") ||
    cleanDest.includes("manali") ||
    cleanDest.includes("delhi") ||
    cleanDest.includes("mumbai");

  const isSouthAsia =
    cleanDest.includes("bali") ||
    cleanDest.includes("bangkok") ||
    cleanDest.includes("thailand") ||
    cleanDest.includes("indonesia") ||
    cleanDest.includes("vietnam") ||
    cleanDest.includes("sri lanka");

  const hasPaidTicketKeywords =
    cleanAct.includes("museum") ||
    cleanAct.includes("gallery") ||
    cleanAct.includes("palace") ||
    cleanAct.includes("castle") ||
    cleanAct.includes("exhibition") ||
    cleanAct.includes("tower") ||
    cleanAct.includes("entry") ||
    cleanAct.includes("admission") ||
    cleanAct.includes("ticket");

  const hasTourKeywords =
    cleanAct.includes("guided tour") ||
    cleanAct.includes("workshop") ||
    cleanAct.includes("cooking class") ||
    cleanAct.includes("excursion") ||
    cleanAct.includes("safari") ||
    cleanAct.includes("adventure") ||
    cleanAct.includes("boat charter");

  let perPerson = 0;
  let isFree = false;
  let source: "Known Landmark Benchmark" | "Activity Tier Estimate" | "Free Attraction" = "Activity Tier Estimate";

  if (hasPaidTicketKeywords) {
    if (isDomestic) perPerson = 300;
    else if (isSouthAsia) perPerson = 600;
    else perPerson = 1600; // European / global museum entry ticket
  } else if (hasTourKeywords) {
    if (isDomestic) perPerson = 1200;
    else if (isSouthAsia) perPerson = 2000;
    else perPerson = 3200; // Guided tour or experience
  } else {
    // General exploration / sight without ticketed keywords is free self-guided sightseeing
    perPerson = 0;
    isFree = true;
    source = "Free Attraction";
  }

  return {
    name: activityName,
    costPerPerson: perPerson,
    totalCost: perPerson * travelers,
    isFree,
    source,
  };
}

export type TravelMode =
  | "nearby_road_trip"
  | "domestic_rail_road"
  | "domestic_flight"
  | "international_flight";

export interface LocationInfo {
  name: string;
  country: string;
  state?: string;
  region?: string;
  isIndia: boolean;
  coords?: [number, number]; // [lon, lat]
}

export interface RouteClassification {
  originName: string;
  destinationName: string;
  originCountry: string;
  destinationCountry: string;
  isDomestic: boolean;
  distanceKm: number | null;
  mode: TravelMode;
  modeLabel: string;
  flightsApplicable: boolean;
  intercityGroundEstimate: number;
  intercityGroundFormula: string;
}

export const KNOWN_CITY_LOCATIONS: Record<
  string,
  { country: string; state?: string; region?: string; coords: [number, number] }
> = {
  // Karnataka
  hassan: { country: "India", state: "Karnataka", region: "South India", coords: [76.10, 13.01] },
  mysore: { country: "India", state: "Karnataka", region: "South India", coords: [76.64, 12.30] },
  mysuru: { country: "India", state: "Karnataka", region: "South India", coords: [76.64, 12.30] },
  bengaluru: { country: "India", state: "Karnataka", region: "South India", coords: [77.59, 12.97] },
  bangalore: { country: "India", state: "Karnataka", region: "South India", coords: [77.59, 12.97] },
  coorg: { country: "India", state: "Karnataka", region: "South India", coords: [75.74, 12.42] },
  madikeri: { country: "India", state: "Karnataka", region: "South India", coords: [75.74, 12.42] },
  kodagu: { country: "India", state: "Karnataka", region: "South India", coords: [75.74, 12.42] },
  chikmagalur: { country: "India", state: "Karnataka", region: "South India", coords: [75.77, 13.32] },
  chikkamagaluru: { country: "India", state: "Karnataka", region: "South India", coords: [75.77, 13.32] },
  mangalore: { country: "India", state: "Karnataka", region: "South India", coords: [74.86, 12.91] },
  mangaluru: { country: "India", state: "Karnataka", region: "South India", coords: [74.86, 12.91] },
  udupi: { country: "India", state: "Karnataka", region: "South India", coords: [74.74, 13.34] },
  hampi: { country: "India", state: "Karnataka", region: "South India", coords: [76.46, 15.33] },
  gokarna: { country: "India", state: "Karnataka", region: "South India", coords: [74.32, 14.54] },
  belur: { country: "India", state: "Karnataka", region: "South India", coords: [75.86, 13.16] },
  halebidu: { country: "India", state: "Karnataka", region: "South India", coords: [75.99, 13.21] },
  hubli: { country: "India", state: "Karnataka", region: "South India", coords: [75.12, 15.36] },
  dharwad: { country: "India", state: "Karnataka", region: "South India", coords: [75.00, 15.45] },
  shivamogga: { country: "India", state: "Karnataka", region: "South India", coords: [75.57, 13.93] },
  shimoga: { country: "India", state: "Karnataka", region: "South India", coords: [75.57, 13.93] },

  // Tamil Nadu & Puducherry
  ooty: { country: "India", state: "Tamil Nadu", region: "South India", coords: [76.70, 11.41] },
  udhagamandalam: { country: "India", state: "Tamil Nadu", region: "South India", coords: [76.70, 11.41] },
  coonoor: { country: "India", state: "Tamil Nadu", region: "South India", coords: [76.80, 11.35] },
  kodaikanal: { country: "India", state: "Tamil Nadu", region: "South India", coords: [77.49, 10.24] },
  chennai: { country: "India", state: "Tamil Nadu", region: "South India", coords: [80.27, 13.08] },
  madras: { country: "India", state: "Tamil Nadu", region: "South India", coords: [80.27, 13.08] },
  coimbatore: { country: "India", state: "Tamil Nadu", region: "South India", coords: [76.96, 11.02] },
  madurai: { country: "India", state: "Tamil Nadu", region: "South India", coords: [78.12, 9.93] },
  pondicherry: { country: "India", state: "Puducherry", region: "South India", coords: [79.81, 11.94] },
  puducherry: { country: "India", state: "Puducherry", region: "South India", coords: [79.81, 11.94] },
  kanyakumari: { country: "India", state: "Tamil Nadu", region: "South India", coords: [77.54, 8.08] },
  rameswaram: { country: "India", state: "Tamil Nadu", region: "South India", coords: [79.31, 9.29] },

  // Kerala
  kochi: { country: "India", state: "Kerala", region: "South India", coords: [76.27, 9.93] },
  cochin: { country: "India", state: "Kerala", region: "South India", coords: [76.27, 9.93] },
  munnar: { country: "India", state: "Kerala", region: "South India", coords: [77.06, 10.09] },
  wayanad: { country: "India", state: "Kerala", region: "South India", coords: [76.13, 11.68] },
  alleppey: { country: "India", state: "Kerala", region: "South India", coords: [76.33, 9.49] },
  alappuzha: { country: "India", state: "Kerala", region: "South India", coords: [76.33, 9.49] },
  trivandrum: { country: "India", state: "Kerala", region: "South India", coords: [76.94, 8.52] },
  thiruvananthapuram: { country: "India", state: "Kerala", region: "South India", coords: [76.94, 8.52] },
  varkala: { country: "India", state: "Kerala", region: "South India", coords: [76.72, 8.74] },
  thekkady: { country: "India", state: "Kerala", region: "South India", coords: [77.17, 9.60] },

  // Goa & Maharashtra
  goa: { country: "India", state: "Goa", region: "West India", coords: [73.83, 15.50] },
  panaji: { country: "India", state: "Goa", region: "West India", coords: [73.83, 15.50] },
  mumbai: { country: "India", state: "Maharashtra", region: "West India", coords: [72.88, 19.08] },
  bombay: { country: "India", state: "Maharashtra", region: "West India", coords: [72.88, 19.08] },
  pune: { country: "India", state: "Maharashtra", region: "West India", coords: [73.86, 18.52] },
  lonavala: { country: "India", state: "Maharashtra", region: "West India", coords: [73.41, 18.75] },
  mahabaleshwar: { country: "India", state: "Maharashtra", region: "West India", coords: [73.66, 17.92] },
  alibaug: { country: "India", state: "Maharashtra", region: "West India", coords: [72.87, 18.64] },
  shirdi: { country: "India", state: "Maharashtra", region: "West India", coords: [74.48, 19.77] },
  nashik: { country: "India", state: "Maharashtra", region: "West India", coords: [73.79, 19.99] },
  nagpur: { country: "India", state: "Maharashtra", region: "West India", coords: [79.09, 21.15] },

  // Andhra & Telangana
  hyderabad: { country: "India", state: "Telangana", region: "South India", coords: [78.49, 17.38] },
  visakhapatnam: { country: "India", state: "Andhra Pradesh", region: "South India", coords: [83.22, 17.69] },
  vizag: { country: "India", state: "Andhra Pradesh", region: "South India", coords: [83.22, 17.69] },
  tirupati: { country: "India", state: "Andhra Pradesh", region: "South India", coords: [79.42, 13.63] },
  vijayawada: { country: "India", state: "Andhra Pradesh", region: "South India", coords: [80.65, 16.51] },

  // North & Central India
  delhi: { country: "India", state: "Delhi", region: "North India", coords: [77.21, 28.61] },
  "new delhi": { country: "India", state: "Delhi", region: "North India", coords: [77.21, 28.61] },
  gurgaon: { country: "India", state: "Haryana", region: "North India", coords: [77.03, 28.46] },
  gurugram: { country: "India", state: "Haryana", region: "North India", coords: [77.03, 28.46] },
  noida: { country: "India", state: "Uttar Pradesh", region: "North India", coords: [77.39, 28.54] },
  agra: { country: "India", state: "Uttar Pradesh", region: "North India", coords: [78.01, 27.18] },
  jaipur: { country: "India", state: "Rajasthan", region: "North India", coords: [75.79, 26.91] },
  udaipur: { country: "India", state: "Rajasthan", region: "North India", coords: [73.71, 24.59] },
  jodhpur: { country: "India", state: "Rajasthan", region: "North India", coords: [73.02, 26.24] },
  jaisalmer: { country: "India", state: "Rajasthan", region: "North India", coords: [70.92, 26.92] },
  pushkar: { country: "India", state: "Rajasthan", region: "North India", coords: [74.55, 26.49] },
  varanasi: { country: "India", state: "Uttar Pradesh", region: "North India", coords: [82.97, 25.32] },
  lucknow: { country: "India", state: "Uttar Pradesh", region: "North India", coords: [80.95, 26.85] },
  ayodhya: { country: "India", state: "Uttar Pradesh", region: "North India", coords: [82.20, 26.80] },
  rishikesh: { country: "India", state: "Uttarakhand", region: "North India", coords: [78.27, 30.09] },
  haridwar: { country: "India", state: "Uttarakhand", region: "North India", coords: [78.16, 29.95] },
  dehradun: { country: "India", state: "Uttarakhand", region: "North India", coords: [78.03, 30.32] },
  mussoorie: { country: "India", state: "Uttarakhand", region: "North India", coords: [78.08, 30.46] },
  nainital: { country: "India", state: "Uttarakhand", region: "North India", coords: [79.46, 29.39] },
  shimla: { country: "India", state: "Himachal Pradesh", region: "North India", coords: [77.17, 31.10] },
  manali: { country: "India", state: "Himachal Pradesh", region: "North India", coords: [77.19, 32.24] },
  dharamshala: { country: "India", state: "Himachal Pradesh", region: "North India", coords: [76.32, 32.22] },
  kasol: { country: "India", state: "Himachal Pradesh", region: "North India", coords: [77.31, 32.01] },
  srinagar: { country: "India", state: "Jammu and Kashmir", region: "North India", coords: [74.80, 34.08] },
  gulmarg: { country: "India", state: "Jammu and Kashmir", region: "North India", coords: [74.38, 34.05] },
  leh: { country: "India", state: "Ladakh", region: "North India", coords: [77.58, 34.15] },
  ladakh: { country: "India", state: "Ladakh", region: "North India", coords: [77.58, 34.15] },
  amritsar: { country: "India", state: "Punjab", region: "North India", coords: [74.87, 31.63] },
  chandigarh: { country: "India", state: "Chandigarh", region: "North India", coords: [76.78, 30.73] },

  // East & Northeast
  kolkata: { country: "India", state: "West Bengal", region: "East India", coords: [88.36, 22.57] },
  calcutta: { country: "India", state: "West Bengal", region: "East India", coords: [88.36, 22.57] },
  darjeeling: { country: "India", state: "West Bengal", region: "East India", coords: [88.26, 27.04] },
  gangtok: { country: "India", state: "Sikkim", region: "East India", coords: [88.61, 27.33] },
  puri: { country: "India", state: "Odisha", region: "East India", coords: [85.82, 19.81] },
  bhubaneswar: { country: "India", state: "Odisha", region: "East India", coords: [85.82, 20.30] },
  shillong: { country: "India", state: "Meghalaya", region: "Northeast India", coords: [91.89, 25.58] },
  guwahati: { country: "India", state: "Assam", region: "Northeast India", coords: [91.74, 26.14] },

  // Global Destinations
  paris: { country: "France", region: "Europe", coords: [2.35, 48.86] },
  london: { country: "United Kingdom", region: "Europe", coords: [-0.13, 51.51] },
  tokyo: { country: "Japan", region: "East Asia", coords: [139.65, 35.68] },
  bali: { country: "Indonesia", region: "Southeast Asia", coords: [115.22, -8.67] },
  denpasar: { country: "Indonesia", region: "Southeast Asia", coords: [115.22, -8.67] },
  dubai: { country: "United Arab Emirates", region: "Middle East", coords: [55.27, 25.20] },
  singapore: { country: "Singapore", region: "Southeast Asia", coords: [103.82, 1.35] },
  bangkok: { country: "Thailand", region: "Southeast Asia", coords: [100.50, 13.76] },
  phuket: { country: "Thailand", region: "Southeast Asia", coords: [98.39, 7.89] },
  rome: { country: "Italy", region: "Europe", coords: [12.50, 41.90] },
  "new york": { country: "United States", region: "North America", coords: [-74.01, 40.71] },
  switzerland: { country: "Switzerland", region: "Europe", coords: [8.54, 47.38] },
  zurich: { country: "Switzerland", region: "Europe", coords: [8.54, 47.38] },
  amsterdam: { country: "Netherlands", region: "Europe", coords: [4.90, 52.37] },
  barcelona: { country: "Spain", region: "Europe", coords: [2.17, 41.39] },
  sydney: { country: "Australia", region: "Oceania", coords: [151.21, -33.87] },
  "kuala lumpur": { country: "Malaysia", region: "Southeast Asia", coords: [101.69, 3.14] },
  vietnam: { country: "Vietnam", region: "Southeast Asia", coords: [105.83, 21.03] },
};

export const INDIAN_STATES: Record<string, string> = {
  karnataka: "Karnataka",
  "tamil nadu": "Tamil Nadu",
  kerala: "Kerala",
  "andhra pradesh": "Andhra Pradesh",
  telangana: "Telangana",
  maharashtra: "Maharashtra",
  goa: "Goa",
  gujarat: "Gujarat",
  rajasthan: "Rajasthan",
  punjab: "Punjab",
  haryana: "Haryana",
  "himachal pradesh": "Himachal Pradesh",
  uttarakhand: "Uttarakhand",
  "uttar pradesh": "Uttar Pradesh",
  bihar: "Bihar",
  "west bengal": "West Bengal",
  odisha: "Odisha",
  "madhya pradesh": "Madhya Pradesh",
  chhattisgarh: "Chhattisgarh",
  jharkhand: "Jharkhand",
  assam: "Assam",
  sikkim: "Sikkim",
  meghalaya: "Meghalaya",
  "arunachal pradesh": "Arunachal Pradesh",
  nagaland: "Nagaland",
  manipur: "Manipur",
  mizoram: "Mizoram",
  tripura: "Tripura",
  "jammu and kashmir": "Jammu and Kashmir",
  "jammu & kashmir": "Jammu and Kashmir",
  kashmir: "Jammu and Kashmir",
  ladakh: "Ladakh",
  delhi: "Delhi",
  "new delhi": "Delhi",
  chandigarh: "Chandigarh",
  puducherry: "Puducherry",
  pondicherry: "Puducherry",
  andaman: "Andaman and Nicobar",
  lakshadweep: "Lakshadweep",
};

export function parseLocation(rawLocation?: string | null): LocationInfo {
  if (!rawLocation || !rawLocation.trim()) {
    return {
      name: "Bengaluru",
      country: "India",
      state: "Karnataka",
      region: "South India",
      isIndia: true,
      coords: [77.59, 12.97],
    };
  }

  const clean = rawLocation.trim();
  const lower = clean.toLowerCase();
  const parts = clean.split(",").map((p) => p.trim());
  const primaryName = parts[0];
  const secondaryName = parts[1] || "";
  const primaryLower = primaryName.toLowerCase();

  // 1. Direct match in KNOWN_CITY_LOCATIONS
  for (const [key, val] of Object.entries(KNOWN_CITY_LOCATIONS)) {
    if (primaryLower === key || lower.includes(key) || key.includes(primaryLower)) {
      return {
        name: primaryName,
        country: val.country,
        state: val.state,
        region: val.region,
        isIndia: val.country === "India",
        coords: val.coords,
      };
    }
  }

  // 2. Check if secondary part or whole string matches an Indian State
  for (const [stateKey, stateVal] of Object.entries(INDIAN_STATES)) {
    if (lower.includes(stateKey)) {
      return {
        name: primaryName,
        country: "India",
        state: stateVal,
        region: "India",
        isIndia: true,
      };
    }
  }

  // 3. Check explicit "india" / "bharat"
  if (lower.includes("india") || lower.includes("bharat")) {
    return {
      name: primaryName,
      country: "India",
      region: "India",
      isIndia: true,
    };
  }

  // 4. Check popular destinations pricing match
  const pop = POPULAR_DESTINATIONS_PRICING.find(
    (p) => p.name.toLowerCase() === primaryLower || lower.includes(p.name.toLowerCase())
  );
  if (pop) {
    return {
      name: pop.name,
      country: pop.country,
      region: pop.region,
      isIndia: pop.country === "India",
    };
  }

  // 5. Check known international countries
  const knownCountries: Record<string, string> = {
    france: "France",
    japan: "Japan",
    italy: "Italy",
    germany: "Germany",
    spain: "Spain",
    uk: "United Kingdom",
    "united kingdom": "United Kingdom",
    usa: "United States",
    "united states": "United States",
    america: "United States",
    indonesia: "Indonesia",
    thailand: "Thailand",
    singapore: "Singapore",
    malaysia: "Malaysia",
    uae: "United Arab Emirates",
    dubai: "United Arab Emirates",
    switzerland: "Switzerland",
    australia: "Australia",
    canada: "Canada",
    greece: "Greece",
    turkey: "Turkey",
    vietnam: "Vietnam",
    "sri lanka": "Sri Lanka",
  };
  for (const [ckey, cval] of Object.entries(knownCountries)) {
    if (lower.includes(ckey)) {
      return {
        name: primaryName,
        country: cval,
        region: "International",
        isIndia: false,
      };
    }
  }

  // 6. If secondary name exists
  if (secondaryName) {
    return {
      name: primaryName,
      country: secondaryName,
      region: "International",
      isIndia: false,
    };
  }

  // Default fallback
  return {
    name: primaryName,
    country: "International",
    region: "International",
    isIndia: false,
  };
}

export function calculateDistanceKm(
  coord1?: [number, number] | null,
  coord2?: [number, number] | null
): number | null {
  if (!coord1 || !coord2) return null;
  const [lon1, lat1] = coord1;
  const [lon2, lat2] = coord2;
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

export function classifyRouteTravelMode(
  originInput?: string | null,
  destInput?: string | null,
  customCoords?: [number, number] | null
): RouteClassification {
  const originLoc = parseLocation(originInput || "Bengaluru");
  const destLoc = parseLocation(destInput || "Mysore");

  const isDomestic = originLoc.country.toLowerCase() === destLoc.country.toLowerCase();
  const destCoords = customCoords || destLoc.coords;
  const directDistance = calculateDistanceKm(originLoc.coords, destCoords);

  // Road/rail factor (~1.15x great-circle distance)
  let distanceKm: number | null = directDistance !== null ? Math.round(directDistance * 1.15) : null;

  if (!isDomestic) {
    return {
      originName: originLoc.name,
      destinationName: destLoc.name,
      originCountry: originLoc.country,
      destinationCountry: destLoc.country,
      isDomestic: false,
      distanceKm,
      mode: "international_flight",
      modeLabel: "International Flight",
      flightsApplicable: true,
      intercityGroundEstimate: 0,
      intercityGroundFormula: "International air travel route",
    };
  }

  // Same country (domestic):
  const isSameState = Boolean(
    originLoc.state &&
    destLoc.state &&
    originLoc.state.toLowerCase() === destLoc.state.toLowerCase()
  );

  // If distanceKm is not available via coordinates:
  if (distanceKm === null) {
    if (isSameState) {
      distanceKm = 140;
    } else {
      distanceKm = 900;
    }
  }

  // 1. Nearby road / ground trip (< 350 km, or same state short trip)
  if (distanceKm <= 350 || (isSameState && distanceKm <= 400)) {
    const roundTripKm = distanceKm * 2;
    const estCab = Math.max(2000, Math.round(roundTripKm * 12));

    return {
      originName: originLoc.name,
      destinationName: destLoc.name,
      originCountry: originLoc.country,
      destinationCountry: destLoc.country,
      isDomestic: true,
      distanceKm,
      mode: "nearby_road_trip",
      modeLabel: "Nearby Road / Ground Trip",
      flightsApplicable: false,
      intercityGroundEstimate: estCab,
      intercityGroundFormula: `Round-trip intercity road transport (~${roundTripKm} km round-trip cab/car/bus)`,
    };
  }

  // 2. Domestic rail / road trip (350 - 700 km, e.g. Bengaluru → Goa)
  if (distanceKm <= 700) {
    const roundTripKm = distanceKm * 2;
    const estTransit = Math.max(3800, Math.round(roundTripKm * 9));

    return {
      originName: originLoc.name,
      destinationName: destLoc.name,
      originCountry: originLoc.country,
      destinationCountry: destLoc.country,
      isDomestic: true,
      distanceKm,
      mode: "domestic_rail_road",
      modeLabel: "Domestic Rail / Road Trip",
      flightsApplicable: false,
      intercityGroundEstimate: estTransit,
      intercityGroundFormula: `Round-trip intercity rail / road travel (~${roundTripKm} km)`,
    };
  }

  // 3. Domestic flight (> 700 km, e.g. Bengaluru → Delhi)
  return {
    originName: originLoc.name,
    destinationName: destLoc.name,
    originCountry: originLoc.country,
    destinationCountry: destLoc.country,
    isDomestic: true,
    distanceKm,
    mode: "domestic_flight",
    modeLabel: "Domestic Flight",
    flightsApplicable: true,
    intercityGroundEstimate: 0,
    intercityGroundFormula: "Domestic flight route",
  };
}

export function getDestinationPricing(
  destinationName?: string | null,
  originName?: string | null
): DestinationPricing {
  if (!destinationName || !destinationName.trim()) {
    return POPULAR_DESTINATIONS_PRICING[0];
  }

  const query = destinationName.toLowerCase().trim();

  // Try exact or partial match with popular destinations
  const found = POPULAR_DESTINATIONS_PRICING.find((d) => {
    const nameMatch = d.name.toLowerCase() === query || query.includes(d.name.toLowerCase());
    const idMatch = d.id.toLowerCase() === query;
    return nameMatch || idMatch;
  });

  if (found) return found;

  // Custom destination: parse geographical location accurately
  const loc = parseLocation(destinationName);
  const cleanName = loc.name;
  const isDomestic = loc.isIndia;
  const country = loc.country;
  const lowerName = destinationName.toLowerCase();

  const isSoutheastAsia =
    lowerName.includes("thailand") ||
    lowerName.includes("bali") ||
    lowerName.includes("vietnam") ||
    lowerName.includes("singapore") ||
    lowerName.includes("malaysia") ||
    lowerName.includes("indonesia") ||
    lowerName.includes("sri lanka");

  const isEurope =
    lowerName.includes("france") ||
    lowerName.includes("italy") ||
    lowerName.includes("spain") ||
    lowerName.includes("germany") ||
    lowerName.includes("uk") ||
    lowerName.includes("united kingdom") ||
    lowerName.includes("london") ||
    lowerName.includes("switzerland") ||
    lowerName.includes("greece") ||
    lowerName.includes("netherlands") ||
    lowerName.includes("amsterdam");

  const isNorthAmerica =
    lowerName.includes("usa") ||
    lowerName.includes("united states") ||
    lowerName.includes("canada") ||
    lowerName.includes("america");

  // Regional baseline parameters in INR
  let flightMin = 45000;
  let flightMax = 75000;
  let stayBudget = 4500;
  let stayModerate = 14500;
  let stayLuxury = 48000;
  let foodBudget = 2200;
  let foodModerate = 5800;
  let foodLuxury = 15000;
  let actBudget = 1000;
  let actModerate = 3200;
  let actLuxury = 10000;
  let transBudget = 600;
  let transModerate = 1600;
  let transLuxury = 5500;

  if (isDomestic) {
    flightMin = 5000;
    flightMax = 11000;
    stayBudget = 1400;
    stayModerate = 4500;
    stayLuxury = 22000;
    foodBudget = 700;
    foodModerate = 1800;
    foodLuxury = 6000;
    actBudget = 400;
    actModerate = 1500;
    actLuxury = 6500;
    transBudget = 350;
    transModerate = 1200;
    transLuxury = 3200;
  } else if (isSoutheastAsia) {
    flightMin = 20000;
    flightMax = 36000;
    stayBudget = 1800;
    stayModerate = 6000;
    stayLuxury = 26000;
    foodBudget = 900;
    foodModerate = 2500;
    foodLuxury = 8000;
    actBudget = 700;
    actModerate = 2600;
    actLuxury = 8500;
    transBudget = 450;
    transModerate = 1500;
    transLuxury = 4200;
  } else if (isNorthAmerica) {
    flightMin = 65000;
    flightMax = 110000;
    stayBudget = 6500;
    stayModerate = 18500;
    stayLuxury = 60000;
    foodBudget = 3000;
    foodModerate = 8000;
    foodLuxury = 20000;
    actBudget = 1400;
    actModerate = 4200;
    actLuxury = 13000;
    transBudget = 750;
    transModerate = 2000;
    transLuxury = 6500;
  } else if (isEurope) {
    flightMin = 48000;
    flightMax = 78000;
    stayBudget = 4800;
    stayModerate = 15000;
    stayLuxury = 50000;
    foodBudget = 2400;
    foodModerate = 6200;
    foodLuxury = 16000;
    actBudget = 1200;
    actModerate = 3500;
    actLuxury = 11000;
    transBudget = 700;
    transModerate = 1800;
    transLuxury = 6000;
  }

  return {
    id: cleanName.toLowerCase().replace(/\s+/g, "-"),
    name: cleanName,
    country: country,
    region: isDomestic ? "India (Domestic)" : (loc.region || "Global Destination"),
    tagline: `Curated travel and expense estimates in Indian Rupees (₹) for your journey to ${cleanName}.`,
    imageUrl: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1035&auto=format&fit=crop",
    currency: "INR",
    flightRange: {
      min: flightMin,
      max: flightMax,
      description: isDomestic
        ? `Typical domestic return flight into ${cleanName} from major Indian hubs`
        : `Estimated round-trip airfare per passenger to ${cleanName} from major travel hubs`,
    },
    accommodation: {
      budget: {
        nightly: stayBudget,
        label: "Hostels & Budget Stays",
        description: `Affordable guesthouses, clean hostels, and budget-friendly rentals in ${cleanName}`,
      },
      moderate: {
        nightly: stayModerate,
        label: "3-4★ Boutique Hotels",
        description: `Comfortable, well-rated boutique hotels situated near city center attractions`,
      },
      luxury: {
        nightly: stayLuxury,
        label: "5★ Luxury Hotels & Resorts",
        description: `Premium five-star luxury suites, resorts with full concierge and wellness amenities`,
      },
    },
    food: {
      budget: {
        daily: foodBudget,
        description: "Local markets, authentic street food stalls, bakeries, and casual quick bites",
      },
      moderate: {
        daily: foodModerate,
        description: "Sit-down local restaurants, popular cafes, and traditional culinary experiences",
      },
      luxury: {
        daily: foodLuxury,
        description: "Fine dining establishments, chef tasting menus, and scenic waterfront tables",
      },
    },
    activities: {
      budget: {
        daily: actBudget,
        description: "Self-guided walking tours, scenic viewpoints, public parks, and historic squares",
      },
      moderate: {
        daily: actModerate,
        description: "Top museum entrance tickets, popular landmark tours, and guided walking excursions",
      },
      luxury: {
        daily: actLuxury,
        description: "Private VIP guided tours, exclusive cultural access, and bespoke local experiences",
      },
    },
    transportation: {
      budget: {
        daily: transBudget,
        airportRoundTrip: isDomestic ? 1500 : isSoutheastAsia ? 2000 : 3500,
        description: "Public metro, city buses, trams, and enjoyable neighborhood walking",
      },
      moderate: {
        daily: transModerate,
        airportRoundTrip: isDomestic ? 2200 : isSoutheastAsia ? 3000 : 5000,
        description: "Local transit passes combined with on-demand rideshare or local taxis",
      },
      luxury: {
        daily: transLuxury,
        airportRoundTrip: isDomestic ? 5000 : isSoutheastAsia ? 7500 : 12000,
        description: "Dedicated private chauffeured vehicles and airport transfer service",
      },
    },
    dailyTotals: {
      budget: stayBudget + foodBudget + actBudget + transBudget,
      moderate: stayModerate + foodModerate + actModerate + transModerate,
      luxury: stayLuxury + foodLuxury + actLuxury + transLuxury,
    },
    highlights: [`Historic ${cleanName} Center`, "Local Cultural Landmarks", "Scenic Viewpoints", "Culinary Highlights"],
  };
}

export interface TripCostBreakdown {
  days: number;
  nightsCount?: number;
  isDailyOnly: boolean;
  currency: "INR";
  flightEstimate: number;
  flightRangeText: string;
  flightPerPerson?: number;
  flightsAvailable?: boolean;
  flightsApplicable?: boolean;
  travelMode?: TravelMode;
  travelModeLabel?: string;
  intercityTransportTotal?: number;
  origin?: string;
  destination?: string;
  originCountry?: string;
  destinationCountry?: string;
  distanceKm?: number | null;
  stayTotal: number;
  foodTotal: number;
  activitiesTotal: number;
  transportTotal: number;
  otherTotal: number;
  groundExpenses?: number;
  dailyTotal: number;
  grandTotal: number;
  perPersonTotal: number;
  selectedTier: "budget" | "moderate" | "luxury";
  activitiesCount?: number;
  perActivityAvg?: number;
  activitiesByDay?: Array<{ day: number; count: number; activities: string[] }>;
  activitiesList?: ActivityCostEstimate[];
  travelers?: number;
  travelersText?: string;
  roomsCount?: number;
  vehiclesCount?: number;
  stayNightly?: number;
  foodDaily?: number;
  transportDaily?: number;
  airportRoundTripPerVehicle?: number;
  airportTransferTotal?: number;
  stayFormula?: string;
  foodFormula?: string;
  transportFormula?: string;
  flightFormula?: string;
  activitiesFormula?: string;
  contingencyFormula?: string;
  lastCalculatedAt?: number;
}

export function calculateTripCostBreakdown(
  pricing: DestinationPricing,
  duration?: string | number | null,
  budgetPreference?: string | null,
  options?: {
    itinerary?: any;
    groupSize?: string | null;
    hotels?: any;
    origin?: string | null;
    destination?: string | null;
    tripTitle?: string | null;
    coordinates?: [number, number] | null;
  }
): TripCostBreakdown {
  const days = parseDurationToDays(duration || undefined);
  const isDailyOnly = !days || days <= 0;
  const numDays = days && days > 0 ? days : 1;
  const nightsCount = isDailyOnly ? 1 : Math.max(1, numDays > 1 ? numDays - 1 : 1);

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

  const travelers = parseGroupSizeToCount(options?.groupSize);
  const roomsCount = Math.max(1, Math.ceil(travelers / 2));
  const vehiclesCount = Math.max(1, Math.ceil(travelers / 4));

  const stayNightly = pricing.accommodation[tier].nightly;
  const foodDaily = pricing.food[tier].daily;
  const activitiesDaily = pricing.activities[tier].daily;
  const transportDaily = pricing.transportation[tier].daily;

  // Extract origin and destination
  let rawOrigin = options?.origin || (options?.itinerary as any)?.source || (options?.itinerary as any)?.origin;
  if (!rawOrigin && options?.tripTitle) {
    const fromMatch = options.tripTitle.match(/(?:from)\s+([a-zA-Z\s]+?)\s+(?:to)\s+([a-zA-Z\s]+?)(?:\s+for|\s+on|\s*[-–|]|$)/i);
    if (fromMatch) {
      rawOrigin = fromMatch[1].trim();
    } else {
      const toMatch = options.tripTitle.match(/^([a-zA-Z\s]+?)\s+(?:to)\s+([a-zA-Z\s]+?)(?:\s+for|\s+on|\s*[-–|]|$)/i);
      if (toMatch) {
        rawOrigin = toMatch[1].trim();
      }
    }
  }
  const rawDest = options?.destination || pricing.name;
  const customCoords = options?.coordinates || (pricing as any).coordinates;
  const route = classifyRouteTravelMode(rawOrigin, rawDest, customCoords);

  // Itinerary-driven activities cost
  const itineraryActivities = countItineraryActivities(options?.itinerary);
  const activitiesBreakdownList: ActivityCostEstimate[] = [];
  let calculatedActivitiesSum = 0;

  if (itineraryActivities.total > 0 && Array.isArray(options?.itinerary?.days)) {
    for (const day of options.itinerary.days) {
      const dayActs = Array.isArray(day?.activities) ? day.activities : [];
      if (dayActs.length > 0) {
        for (const a of dayActs) {
          const actName = a?.activity || a?.name || a?.title || (typeof a === "string" ? a : "");
          if (actName) {
            const est = estimateActivityCost(actName, pricing.name, tier, travelers);
            activitiesBreakdownList.push({
              ...est,
              id: a?.id,
            });
            calculatedActivitiesSum += est.totalCost;
          }
        }
      } else {
        const periods = ["morning", "afternoon", "evening"] as const;
        for (const p of periods) {
          const val = day?.[p];
          if (val) {
            const title = typeof val === "string" ? val : val.activity || val.name || val.title;
            if (title) {
              const est = estimateActivityCost(title, pricing.name, tier, travelers);
              activitiesBreakdownList.push(est);
              calculatedActivitiesSum += est.totalCost;
            }
          }
        }
      }
    }
  }

  // If itinerary activities exist, sum their individual realistic estimates; otherwise use daily baseline
  const activitiesTotal =
    activitiesBreakdownList.length > 0
      ? calculatedActivitiesSum
      : activitiesDaily * numDays * travelers;

  const perActivityAvg =
    activitiesBreakdownList.length > 0
      ? Math.round(activitiesTotal / (itineraryActivities.total * travelers))
      : Math.round(activitiesDaily / 2);

  // Stays: per room per night × nights × rooms
  const stayTotal = stayNightly * nightsCount * roomsCount;

  // Food: per person per day × days × travelers
  const foodTotal = foodDaily * numDays * travelers;

  // Transportation:
  // - Daily public transit passes per traveler per day
  // - If flights applicable: airport cab / transfer round-trip per vehicle (shared by group)
  // - If road/rail trip: intercity round-trip transport between origin and destination
  const transitDailyTotal = transportDaily * numDays * travelers;
  let airportTransferTotal = 0;
  let intercityGroundTotal = 0;

  if (route.flightsApplicable) {
    const airportRoundTripPerVehicle = pricing.transportation[tier].airportRoundTrip ?? 0;
    airportTransferTotal = isDailyOnly ? 0 : airportRoundTripPerVehicle * vehiclesCount;
  } else {
    // Intercity ground transit for road / rail trips
    const tierMultiplier = tier === "budget" ? 0.7 : tier === "luxury" ? 1.6 : 1.0;
    intercityGroundTotal = Math.round(route.intercityGroundEstimate * tierMultiplier * vehiclesCount);
  }

  const transportTotal = transitDailyTotal + airportTransferTotal + intercityGroundTotal;

  const flightsAvailable = Boolean(
    route.flightsApplicable &&
    pricing.flightRange &&
    (pricing.flightRange.min > 0 || pricing.flightRange.max > 0)
  );
  const flightAvg = flightsAvailable
    ? Math.round((pricing.flightRange.min + pricing.flightRange.max) / 2)
    : 0;
  const flightEstimate = route.flightsApplicable ? flightAvg * travelers : 0;

  // Contingency & incidentals buffer (~5% on total ground costs)
  const groundExpenses = stayTotal + foodTotal + activitiesTotal + transportTotal;
  const otherTotal = Math.round(groundExpenses * 0.05);

  const dailyTotal = Math.round(groundExpenses / numDays);
  const grandTotal = isDailyOnly
    ? dailyTotal
    : flightEstimate + groundExpenses + otherTotal;

  const perPersonTotal = Math.round(grandTotal / travelers);

  const flightRangeText = !route.flightsApplicable
    ? "Not applicable"
    : flightsAvailable
    ? `₹${formatINR(pricing.flightRange.min)} - ₹${formatINR(pricing.flightRange.max)}`
    : "Price unavailable";

  const stayFormula = `~₹${formatINR(stayNightly)}/night × ${nightsCount} ${nightsCount === 1 ? "night" : "nights"} (${roomsCount} ${roomsCount === 1 ? "room" : "rooms"})`;
  const foodFormula = `~₹${formatINR(foodDaily)}/day per traveler × ${numDays} ${numDays === 1 ? "day" : "days"} (${travelers} ${travelers === 1 ? "traveler" : "travelers"})`;

  const transportFormula = !route.flightsApplicable
    ? `~₹${formatINR(transportDaily)}/p/day local transit × ${travelers}p × ${numDays}d (₹${formatINR(transitDailyTotal)}) + ~₹${formatINR(intercityGroundTotal)} round-trip intercity road travel (${vehiclesCount} ${vehiclesCount === 1 ? "vehicle" : "vehicles"})`
    : airportTransferTotal > 0
    ? `~₹${formatINR(transportDaily)}/p/day transit × ${travelers}p × ${numDays}d (₹${formatINR(transitDailyTotal)}) + ₹${formatINR(pricing.transportation[tier].airportRoundTrip ?? 0)} airport transfer round-trip (${vehiclesCount} ${vehiclesCount === 1 ? "cab" : "cabs"})`
    : `~₹${formatINR(transportDaily)}/p/day transit × ${travelers} traveler${travelers > 1 ? "s" : ""} × ${numDays} day${numDays > 1 ? "s" : ""}`;

  const flightFormula = !route.flightsApplicable
    ? `${route.modeLabel} (~${route.distanceKm || 120} km) — airfare not applicable for this route`
    : flightsAvailable
    ? `~₹${formatINR(flightAvg)}/traveler (round-trip) × ${travelers} traveler${travelers > 1 ? "s" : ""}`
    : "Price unavailable";

  const activitiesFormula = activitiesBreakdownList.length > 0
    ? `${activitiesBreakdownList.length} scheduled activities itemized (free sights ₹0) × ${travelers} traveler${travelers > 1 ? "s" : ""}`
    : `~₹${formatINR(activitiesDaily)}/p/day × ${travelers} traveler${travelers > 1 ? "s" : ""} × ${numDays} day${numDays > 1 ? "s" : ""}`;
  const contingencyFormula = `5% buffer on ground expenses (₹${formatINR(groundExpenses)})`;

  return {
    days: numDays,
    nightsCount,
    isDailyOnly,
    currency: "INR",
    flightEstimate,
    flightRangeText,
    flightPerPerson: flightAvg,
    flightsAvailable,
    flightsApplicable: route.flightsApplicable,
    travelMode: route.mode,
    travelModeLabel: route.modeLabel,
    intercityTransportTotal: intercityGroundTotal,
    origin: route.originName,
    destination: route.destinationName,
    originCountry: route.originCountry,
    destinationCountry: route.destinationCountry,
    distanceKm: route.distanceKm,
    stayTotal,
    foodTotal,
    activitiesTotal,
    transportTotal,
    otherTotal,
    groundExpenses,
    dailyTotal,
    grandTotal,
    perPersonTotal,
    selectedTier: tier,
    activitiesCount: itineraryActivities.total,
    perActivityAvg,
    activitiesByDay: itineraryActivities.byDay,
    activitiesList: activitiesBreakdownList,
    travelers,
    travelersText:
      options?.groupSize
        ? options.groupSize.toLowerCase().includes("solo / couple") || options.groupSize.toLowerCase().includes("couple / solo")
          ? "Solo Traveler"
          : options.groupSize
        : travelers === 1
          ? "Solo Traveler"
          : `${travelers} Travelers`,
    roomsCount,
    vehiclesCount,
    stayNightly,
    foodDaily,
    transportDaily,
    airportRoundTripPerVehicle: pricing.transportation[tier].airportRoundTrip,
    airportTransferTotal,
    stayFormula,
    foodFormula,
    transportFormula,
    flightFormula,
    activitiesFormula,
    contingencyFormula,
    lastCalculatedAt: Date.now(),
  };
}
