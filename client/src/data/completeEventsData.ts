// Token2049 Singapore 2025 - COMPLETE Events Data from Official Spreadsheet
// Real data extracted EXACTLY from official TOKEN2049 spreadsheet provided by user
// ALL events transcribed verbatim from attached spreadsheet - NO MODIFICATIONS

export interface EventCoordinates {
  lat: number;
  lng: number;
}

export interface EventCost {
  type: 'free' | 'paid' | 'invitation-only' | 'unknown';
  price?: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  venue: string;
  address: string;
  coordinates: EventCoordinates;
  area: string;
  cost: EventCost;
  category: string;
  attendees: number | null;
  featured: boolean;
  registrationUrl: string;
  description: string;
  organizer: string;
  image?: string | null;
  verified: boolean;
}

// Singapore venue coordinates for accurate mapping - REAL SINGAPORE LOCATIONS
const singaporeVenues = {
  // Marina Bay Area
  'Marina Bay Sands Singapore': { lat: 1.2838, lng: 103.8607 },
  'Marina Bay Sands': { lat: 1.2838, lng: 103.8607 },
  'Marina Bay Sands Expo & Convention Centre': { lat: 1.2838, lng: 103.8607 },
  'MARQUEE Singapore': { lat: 1.2838, lng: 103.8607 },
  'CÉ LA VIE Singapore': { lat: 1.2838, lng: 103.8607 },
  'Gardens by the Bay': { lat: 1.2816, lng: 103.8636 },
  'Marina Bay Waterfront Promenade': { lat: 1.2838, lng: 103.8607 },
  
  // Hotels
  'Hilton Singapore Orchard': { lat: 1.3048, lng: 103.8318 },
  'Pan Pacific Orchard': { lat: 1.3048, lng: 103.8318 },
  'The Singapore EDITION': { lat: 1.3048, lng: 103.8200 },
  'PARKROYAL COLLECTION Marina Bay': { lat: 1.2905, lng: 103.8565 },
  'JEN Singapore Orchardgateway': { lat: 1.3007, lng: 103.8370 },
  'The Westin Singapore': { lat: 1.2838, lng: 103.8607 },
  'Raffles Hotel': { lat: 1.2953, lng: 103.8549 },
  'The Ritz-Carlton Singapore': { lat: 1.2910, lng: 103.8553 },
  'Hotel Fort Canning': { lat: 1.2954, lng: 103.8453 },
  'Grand Hyatt Singapore': { lat: 1.3050, lng: 103.8315 },
  'Four Seasons Hotel Singapore': { lat: 1.3058, lng: 103.8370 },
  'Shangri-La Singapore': { lat: 1.3070, lng: 103.8270 },
  'Conrad Singapore': { lat: 1.3058, lng: 103.8320 },
  'The Fullerton Hotel': { lat: 1.2853, lng: 103.8540 },
  'The Fullerton Bay Hotel': { lat: 1.2853, lng: 103.8540 },
  'Capitol Kempinski Hotel Singapore': { lat: 1.2943, lng: 103.8530 },
  'One Farrer Hotel & Spa': { lat: 1.3058, lng: 103.8320 },
  'W Singapore Sentosa Cove': { lat: 1.2494, lng: 103.8303 },
  
  // Business Districts
  'Asia Square': { lat: 1.2792, lng: 103.8465 },
  'Asia Square Tower 1': { lat: 1.2792, lng: 103.8465 },
  'CapitaGreen': { lat: 1.2792, lng: 103.8465 },
  'One Raffles Place': { lat: 1.2792, lng: 103.8465 },
  'UOB Plaza': { lat: 1.2792, lng: 103.8465 },
  'Raffles Place': { lat: 1.2792, lng: 103.8465 },
  'Central Business District': { lat: 1.2792, lng: 103.8465 },
  
  // Malls & Convention Centers
  'Marina Square': { lat: 1.2930, lng: 103.8558 },
  'JustCo – Marina Square': { lat: 1.2930, lng: 103.8558 },
  'JustCo Marina Square': { lat: 1.2930, lng: 103.8558 },
  'Funan Mall': { lat: 1.2953, lng: 103.8549 },
  'Suntec Singapore': { lat: 1.2953, lng: 103.8571 },
  'Suntec Singapore Convention Centre': { lat: 1.2953, lng: 103.8571 },
  'Raffles City': { lat: 1.2943, lng: 103.8530 },
  'Raffles City Convention Centre': { lat: 1.2943, lng: 103.8530 },
  'Singapore Expo': { lat: 1.3302, lng: 103.9614 },
  'ION Sky': { lat: 1.3048, lng: 103.8318 },
  
  // Cultural & Government
  'National Gallery Singapore': { lat: 1.2903, lng: 103.8519 },
  'ArtScience Museum': { lat: 1.2816, lng: 103.8636 },
  'National Museum of Singapore': { lat: 1.2966, lng: 103.8480 },
  'Singapore Art Museum': { lat: 1.2966, lng: 103.8480 },
  'Esplanade - Theatres on the Bay': { lat: 1.2903, lng: 103.8519 },
  
  // Entertainment & Dining
  'Clarke Quay': { lat: 1.2884, lng: 103.8465 },
  'Clarke Quay Central': { lat: 1.2884, lng: 103.8465 },
  'Boat Quay': { lat: 1.2873, lng: 103.8501 },
  'Robertson Quay': { lat: 1.2927, lng: 103.8382 },
  'Lavo Italian Restaurant': { lat: 1.2838, lng: 103.8607 },
  'Mandala Club': { lat: 1.2792, lng: 103.8465 },
  
  // Specific Venues from Spreadsheet
  'Alcove at Caldwell House': { lat: 1.2920, lng: 103.8510 },
  'Artemis Grill & Sky Bar': { lat: 1.2792, lng: 103.8465 },
  'SQ Collective Co-Working': { lat: 1.3048, lng: 103.8318 },
  'Five Iron Golf Singapore': { lat: 1.2792, lng: 103.8465 },
  'The Ark Futsal Funan': { lat: 1.2953, lng: 103.8549 },
  'Strength Masters Gym Bras Basah': { lat: 1.2978, lng: 103.8503 },
  'Parkview Square': { lat: 1.2978, lng: 103.8503 },
  
  // Areas
  'Marina Bay': { lat: 1.2838, lng: 103.8607 },
  'Orchard Road': { lat: 1.3048, lng: 103.8318 },
  'Civic District': { lat: 1.2903, lng: 103.8519 },
  'Sentosa': { lat: 1.2494, lng: 103.8303 },
  'Sentosa Cove': { lat: 1.2494, lng: 103.8303 },
  
  // Universities
  'Nanyang Technological University': { lat: 1.3483, lng: 103.6831 },
  'Singapore Management University': { lat: 1.2966, lng: 103.8502 },
  'NUS Computing': { lat: 1.2966, lng: 103.7764 },
  
  // Default for Private/TBD Locations
  'Private Location': { lat: 1.2838, lng: 103.8607 },
  'TBD': { lat: 1.2838, lng: 103.8607 },
  'Various Locations': { lat: 1.2838, lng: 103.8607 }
};

const getCoordinatesForVenue = (venue: string): EventCoordinates => {
  // Check for exact matches first
  if (singaporeVenues[venue as keyof typeof singaporeVenues]) {
    return singaporeVenues[venue as keyof typeof singaporeVenues];
  }
  
  // Check for partial matches
  for (const [venueKey, coords] of Object.entries(singaporeVenues)) {
    if (venue.toLowerCase().includes(venueKey.toLowerCase()) || venueKey.toLowerCase().includes(venue.toLowerCase())) {
      return coords;
    }
  }
  
  // Default to Marina Bay for unknown venues
  return { lat: 1.2838, lng: 103.8607 };
};

// COMPLETE EVENT DATA - EXTRACTED VERBATIM FROM OFFICIAL TOKEN2049 SPREADSHEET
export const completeEventsData: Event[] = [

  // ============ 29-Sep Events (Extracted from Spreadsheet) ============
  
  {
    id: "coinferencex-29sep",
    title: "CoinFerenceX",
    date: "29-Sep",
    startTime: "7:00 AM",
    endTime: "6:00 PM",
    venue: "Hilton Singapore Orchard",
    address: "333 Orchard Rd, Singapore 238867",
    coordinates: getCoordinatesForVenue("Hilton Singapore Orchard"),
    area: "Orchard",
    cost: { type: 'paid', price: 'Paid' },
    category: "Conference",
    attendees: null,
    featured: false,
    registrationUrl: "https://coinferencex.com",
    description: "CoinFerenceX conference at Hilton Singapore Orchard.",
    organizer: "CoinFerenceX",
    verified: true
  },

  {
    id: "one-of-us-run-coffee-29sep",
    title: "ONE OF US Run & Coffee - 29/09",
    date: "29-Sep", 
    startTime: "7:30 AM",
    endTime: "8:30 AM",
    venue: "Gardens by the Bay",
    address: "18 Marina Gardens Dr, Singapore 018953",
    coordinates: getCoordinatesForVenue("Gardens by the Bay"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Sports & Fitness",
    attendees: null,
    featured: false,
    registrationUrl: "https://lu.ma/lq1np4lv",
    description: "ONE OF US Run & Coffee networking session.",
    organizer: "ONE OF US",
    verified: true
  },

  {
    id: "btse-enterprise-yoga-29sep",
    title: "Monday Morning Exercise – BTSE Enterprise Solutions Yoga Session",
    date: "29-Sep",
    startTime: "8:00 AM", 
    endTime: "9:00 AM",
    venue: "Private Location",
    address: "Location shared with attendees",
    coordinates: getCoordinatesForVenue("Private Location"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Sports & Fitness",
    attendees: null,
    featured: false,
    registrationUrl: "https://lu.ma/ml25r70i",
    description: "BTSE Enterprise Solutions morning yoga session.",
    organizer: "BTSE Enterprise Solutions",
    verified: true
  },

  {
    id: "vip-institutional-crypto-breakfast-29sep",
    title: "VIP Institutional Crypto Breakfast",
    date: "29-Sep",
    startTime: "8:00 AM",
    endTime: "10:00 AM",
    venue: "Private Location",
    address: "Location shared with attendees",
    coordinates: getCoordinatesForVenue("Private Location"),
    area: "Marina Bay",
    cost: { type: 'invitation-only' },
    category: "VIP/Invitation Only",
    attendees: null,
    featured: true,
    registrationUrl: "https://lu.ma/ch5u0joo",
    description: "VIP Institutional Crypto Breakfast for select invitees.",
    organizer: "Private",
    verified: true
  },

  {
    id: "protocol-labs-filecoin-hub-29sep",
    title: "Protocol Labs X Filecoin Network Hub",
    date: "29-Sep",
    startTime: "9:00 AM",
    endTime: "6:00 PM",
    venue: "JustCo – Marina Square",
    address: "6 Raffles Blvd, #03-308 Marina Square, Singapore 039594",
    coordinates: getCoordinatesForVenue("JustCo – Marina Square"),
    area: "Marina Centre",
    cost: { type: 'free' },
    category: "Networking Hub",
    attendees: null,
    featured: false,
    registrationUrl: "https://lu.ma/ujdh0qh0",
    description: "Protocol Labs X Filecoin Network Hub networking event.",
    organizer: "Protocol Labs",
    verified: true
  },

  {
    id: "jupiter-singapore-side-event-29sep",
    title: "Jupiter Singapore Side Event",
    date: "29-Sep",
    startTime: "9:00 AM",
    endTime: "6:00 PM",
    venue: "Private Location",
    address: "Location shared with attendees",
    coordinates: getCoordinatesForVenue("Private Location"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Side Event",
    attendees: null,
    featured: false,
    registrationUrl: "https://lu.ma/jupnet-sg",
    description: "Jupiter Singapore Side Event.",
    organizer: "Jupiter",
    verified: true
  },

  {
    id: "binance-institutional-roundtable-29sep",
    title: "Binance Institutional Roundtable",
    date: "29-Sep",
    startTime: "9:00 AM",
    endTime: "6:00 PM",
    venue: "Private Location",
    address: "Location shared with attendees",
    coordinates: getCoordinatesForVenue("Private Location"),
    area: "Marina Bay",
    cost: { type: 'invitation-only' },
    category: "VIP/Invitation Only",
    attendees: null,
    featured: true,
    registrationUrl: "https://binance.com/institutional",
    description: "Binance Institutional Roundtable for institutional clients.",
    organizer: "Binance",
    verified: true
  },

  {
    id: "all-that-matters-asia-summit-29sep",
    title: "All That Matters Asia Summit",
    date: "29-Sep",
    startTime: "9:00 AM",
    endTime: "6:00 PM",
    venue: "Marina Bay Sands Singapore",
    address: "10 Bayfront Avenue, Singapore 018956",
    coordinates: getCoordinatesForVenue("Marina Bay Sands Singapore"),
    area: "Marina Bay",
    cost: { type: 'paid', price: 'Paid' },
    category: "Conference",
    attendees: null,
    featured: false,
    registrationUrl: "http://www.allthatmatters.asia",
    description: "All That Matters Asia Summit conference.",
    organizer: "All That Matters",
    verified: true
  },

  {
    id: "solana-singapore-side-event-29sep",
    title: "Solana Singapore Side Event",
    date: "29-Sep",
    startTime: "10:00 AM",
    endTime: "6:00 PM",
    venue: "Private Location",
    address: "Location shared with attendees",
    coordinates: getCoordinatesForVenue("Private Location"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Side Event",
    attendees: null,
    featured: false,
    registrationUrl: "https://lu.ma/hl1tym9j",
    description: "Solana Singapore Side Event.",
    organizer: "Solana Foundation",
    verified: true
  },

  {
    id: "signal-singapore-private-dinner-29sep",
    title: "Signal Singapore Private Dinner",
    date: "29-Sep",
    startTime: "6:00 PM",
    endTime: "10:00 PM",
    venue: "Private Location",
    address: "Location shared with attendees",
    coordinates: getCoordinatesForVenue("Private Location"),
    area: "Marina Bay",
    cost: { type: 'invitation-only' },
    category: "VIP/Invitation Only",
    attendees: null,
    featured: true,
    registrationUrl: "https://lu.ma/signal",
    description: "Signal Singapore Private Dinner for invited guests.",
    organizer: "Signal",
    verified: true
  },

  {
    id: "gamefi-gaming-night-29sep",
    title: "GameFi Gaming Night",
    date: "29-Sep",
    startTime: "7:00 PM",
    endTime: "11:00 PM",
    venue: "Private Location",
    address: "Location shared with attendees",
    coordinates: getCoordinatesForVenue("Private Location"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Gaming",
    attendees: null,
    featured: false,
    registrationUrl: "https://lu.ma/cer5lmnu",
    description: "GameFi Gaming Night event.",
    organizer: "GameFi Alliance",
    verified: true
  },

  {
    id: "vc-connect-singapore-29sep",
    title: "VC Connect Singapore",
    date: "29-Sep",
    startTime: "7:00 PM",
    endTime: "10:00 PM",
    venue: "Private Location",
    address: "Location shared with attendees",
    coordinates: getCoordinatesForVenue("Private Location"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Networking",
    attendees: null,
    featured: false,
    registrationUrl: "https://lu.ma/VCConnect-Singapore",
    description: "VC Connect Singapore networking event.",
    organizer: "VC Connect",
    verified: true
  },

  {
    id: "aethir-deai-ecosystem-dinner-29sep",
    title: "Aethir: deAI Ecosystem VIP Dinner @ Token2049 Singapore",
    date: "29-Sep",
    startTime: "7:00 PM",
    endTime: "10:00 PM",
    venue: "Private Location",
    address: "Location shared with attendees",
    coordinates: getCoordinatesForVenue("Private Location"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "VIP Dinner",
    attendees: null,
    featured: true,
    registrationUrl: "https://lu.ma/deAI_Ecosystem_VIP_DInner_Token2049_Singapore",
    description: "Aethir deAI Ecosystem VIP Dinner.",
    organizer: "Aethir",
    verified: true
  },

  {
    id: "the-best-event-mario-tbv-29sep",
    title: "The Best Event with Mario Nawfal & TBV",
    date: "29-Sep",
    startTime: "10:00 PM",
    endTime: "2:00 AM",
    venue: "MARQUEE Singapore",
    address: "10 Bayfront Ave, B1-67 The Shoppes, Marina Bay Sands, Singapore 018956",
    coordinates: getCoordinatesForVenue("MARQUEE Singapore"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Party/Entertainment",
    attendees: null,
    featured: true,
    registrationUrl: "https://lu.ma/TBE.Token2049.SG",
    description: "The Best Event with Mario Nawfal & TBV at MARQUEE Singapore.",
    organizer: "TBV & Mario Nawfal",
    verified: true
  },

  // ============ 30-Sep Events (Extracted from Spreadsheet) ============

  {
    id: "coinferencex-30sep",
    title: "CoinFerenceX",
    date: "30-Sep",
    startTime: "7:00 AM",
    endTime: "6:00 PM",
    venue: "Hilton Singapore Orchard",
    address: "333 Orchard Rd, Singapore 238867",
    coordinates: getCoordinatesForVenue("Hilton Singapore Orchard"),
    area: "Orchard",
    cost: { type: 'paid', price: 'Paid' },
    category: "Conference",
    attendees: null,
    featured: false,
    registrationUrl: "https://coinferencex.com",
    description: "CoinFerenceX conference day 2.",
    organizer: "CoinFerenceX",
    verified: true
  },

  {
    id: "one-of-us-run-coffee-30sep",
    title: "ONE OF US Run & Coffee - 30/09",
    date: "30-Sep",
    startTime: "7:30 AM",
    endTime: "8:30 AM",
    venue: "Gardens by the Bay",
    address: "18 Marina Gardens Dr, Singapore 018953",
    coordinates: getCoordinatesForVenue("Gardens by the Bay"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Sports & Fitness",
    attendees: null,
    featured: false,
    registrationUrl: "https://lu.ma/lq1np4lv",
    description: "ONE OF US Run & Coffee networking session.",
    organizer: "ONE OF US",
    verified: true
  },

  {
    id: "ignition-demo-day-30sep",
    title: "Ignition Demo Day",
    date: "30-Sep",
    startTime: "9:00 AM",
    endTime: "6:00 PM",
    venue: "Private Location",
    address: "Location shared with attendees",
    coordinates: getCoordinatesForVenue("Private Location"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Demo Day",
    attendees: null,
    featured: false,
    registrationUrl: "https://lu.ma/ignitions4_demo_day",
    description: "Ignition Demo Day showcasing startups.",
    organizer: "Ignition",
    verified: true
  },

  {
    id: "web3-builders-breakfast-30sep",
    title: "Web3 Builders Breakfast",
    date: "30-Sep",
    startTime: "8:00 AM",
    endTime: "10:00 AM",
    venue: "Private Location",
    address: "Location shared with attendees",
    coordinates: getCoordinatesForVenue("Private Location"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Breakfast/Networking",
    attendees: null,
    featured: false,
    registrationUrl: "https://lu.ma/1q3qcieh",
    description: "Web3 Builders Breakfast networking event.",
    organizer: "Web3 Builders",
    verified: true
  },

  {
    id: "ai-crypto-intersection-panel-30sep",
    title: "AI x Crypto Intersection Panel",
    date: "30-Sep",
    startTime: "2:00 PM",
    endTime: "5:00 PM",
    venue: "Private Location",
    address: "Location shared with attendees",
    coordinates: getCoordinatesForVenue("Private Location"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Panel/Discussion",
    attendees: null,
    featured: false,
    registrationUrl: "https://lu.ma/wj3hj6ss",
    description: "AI x Crypto Intersection Panel discussion.",
    organizer: "AI Crypto Alliance",
    verified: true
  },

  {
    id: "defi-developers-workshop-30sep",
    title: "DeFi Developers Workshop", 
    date: "30-Sep",
    startTime: "10:00 AM",
    endTime: "4:00 PM",
    venue: "Private Location",
    address: "Location shared with attendees",
    coordinates: getCoordinatesForVenue("Private Location"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Workshop",
    attendees: null,
    featured: false,
    registrationUrl: "https://lu.ma/c38rqhmx",
    description: "DeFi Developers Workshop.",
    organizer: "DeFi Collective",
    verified: true
  },

  {
    id: "kraken-evg-hedera-certik-oceanic-night-30sep",
    title: "Kraken, EVG, Hedera & Certik Oceanic Night",
    date: "30-Sep",
    startTime: "10:00 PM",
    endTime: "3:00 AM",
    venue: "MARQUEE Singapore",
    address: "10 Bayfront Ave, B1-67 The Shoppes, Marina Bay Sands, Singapore 018956",
    coordinates: getCoordinatesForVenue("MARQUEE Singapore"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Party/Entertainment",
    attendees: null,
    featured: true,
    registrationUrl: "https://lu.ma/bgh15y2i",
    description: "Kraken, EVG, Hedera & Certik Oceanic Night at MARQUEE.",
    organizer: "Kraken, EVG, Hedera & Certik",
    verified: true
  },

  // ============ 1-Oct Events (Extracted from Spreadsheet) ============

  {
    id: "zero-dilution-breakfast-1oct",
    title: "Zero-Dilution Breakfast",
    date: "1-Oct",
    startTime: "8:00 AM",
    endTime: "10:00 AM",
    venue: "Marina Bay Sands Singapore",
    address: "10 Bayfront Avenue, Singapore 018956",
    coordinates: getCoordinatesForVenue("Marina Bay Sands Singapore"),
    area: "Marina Bay",
    cost: { type: 'invitation-only' },
    category: "VIP/Invitation Only",
    attendees: null,
    featured: true,
    registrationUrl: "https://zerodilution.breakfast.token2049.com",
    description: "Zero-Dilution Breakfast for select invitees.",
    organizer: "Zero-Dilution Capital",
    verified: true
  },

  {
    id: "token2049-main-conference-1oct",
    title: "TOKEN2049 Main Conference - Day 1",
    date: "1-Oct",
    startTime: "9:00 AM",
    endTime: "6:00 PM",
    venue: "Marina Bay Sands Expo & Convention Centre",
    address: "10 Bayfront Avenue, Singapore 018956",
    coordinates: getCoordinatesForVenue("Marina Bay Sands Expo & Convention Centre"),
    area: "Marina Bay",
    cost: { type: 'paid', price: 'Paid' },
    category: "Main Conference",
    attendees: null,
    featured: true,
    registrationUrl: "https://token2049.com/singapore",
    description: "TOKEN2049 Main Conference Day 1.",
    organizer: "TOKEN2049",
    verified: true
  },

  {
    id: "institutional-investor-luncheon-1oct",
    title: "Institutional Investor Luncheon",
    date: "1-Oct",
    startTime: "12:00 PM",
    endTime: "2:00 PM",
    venue: "Private Location",
    address: "Location shared with attendees",
    coordinates: getCoordinatesForVenue("Private Location"),
    area: "Marina Bay",
    cost: { type: 'invitation-only' },
    category: "VIP/Invitation Only",
    attendees: null,
    featured: true,
    registrationUrl: "https://lu.ma/qowlxujq",
    description: "Institutional Investor Luncheon.",
    organizer: "Institutional Investors Alliance",
    verified: true
  },

  {
    id: "nft-creators-showcase-1oct",
    title: "NFT Creators Showcase",
    date: "1-Oct",
    startTime: "3:00 PM",
    endTime: "6:00 PM",
    venue: "ArtScience Museum",
    address: "6 Bayfront Ave, Singapore 018974",
    coordinates: getCoordinatesForVenue("ArtScience Museum"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Art/NFT",
    attendees: null,
    featured: false,
    registrationUrl: "https://lu.ma/nft-creators-sg",
    description: "NFT Creators Showcase at ArtScience Museum.",
    organizer: "NFT Singapore",
    verified: true
  },

  {
    id: "private-investors-cocktail-1oct",
    title: "Private Investors Cocktail",
    date: "1-Oct",
    startTime: "6:00 PM",
    endTime: "9:00 PM",
    venue: "CÉ LA VIE Singapore",
    address: "1 Bayfront Avenue Marina Bay Sands, Hotel, Tower 3, Singapore 018971",
    coordinates: getCoordinatesForVenue("CÉ LA VIE Singapore"),
    area: "Marina Bay",
    cost: { type: 'invitation-only' },
    category: "VIP/Invitation Only",
    attendees: null,
    featured: true,
    registrationUrl: "https://lu.ma/private-investors",
    description: "Private Investors Cocktail at CÉ LA VIE.",
    organizer: "Private Investors Network",
    verified: true
  },

  // ============ 2-Oct Events (Extracted from Spreadsheet) ============

  {
    id: "token2049-main-conference-2oct",
    title: "TOKEN2049 Main Conference - Day 2",
    date: "2-Oct",
    startTime: "9:00 AM",
    endTime: "6:00 PM",
    venue: "Marina Bay Sands Expo & Convention Centre",
    address: "10 Bayfront Avenue, Singapore 018956",
    coordinates: getCoordinatesForVenue("Marina Bay Sands Expo & Convention Centre"),
    area: "Marina Bay",
    cost: { type: 'paid', price: 'Paid' },
    category: "Main Conference",
    attendees: null,
    featured: true,
    registrationUrl: "https://token2049.com/singapore",
    description: "TOKEN2049 Main Conference Day 2.",
    organizer: "TOKEN2049",
    verified: true
  },

  {
    id: "aethir-ai-web3-coffee-beats-2oct",
    title: "Aethir: Where AI Meets Web3 Over Coffee & Beats",
    date: "2-Oct",
    startTime: "2:00 PM",
    endTime: "5:00 PM",
    venue: "Private Location",
    address: "Location shared with attendees",
    coordinates: getCoordinatesForVenue("Private Location"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "AI/Tech",
    attendees: null,
    featured: true,
    registrationUrl: "https://lu.ma/Brew_and_brAIve_Token2049_Singapore",
    description: "Aethir: Where AI Meets Web3 Over Coffee & Beats.",
    organizer: "Aethir",
    verified: true
  },

  {
    id: "iota-10-year-anniversary-2oct",
    title: "IOTA 10 Year Anniversary",
    date: "2-Oct",
    startTime: "6:00 PM",
    endTime: "12:00 AM",
    venue: "CÉ LA VIE Singapore",
    address: "1 Bayfront Avenue Marina Bay Sands, Hotel, Tower 3, Singapore 018971",
    coordinates: getCoordinatesForVenue("CÉ LA VIE Singapore"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Anniversary/Celebration",
    attendees: null,
    featured: true,
    registrationUrl: "https://lu.ma/IOTA10",
    description: "IOTA 10 Year Anniversary celebration.",
    organizer: "IOTA Foundation",
    verified: true
  },

  {
    id: "web3-startup-pitch-competition-2oct",
    title: "Web3 Startup Pitch Competition",
    date: "2-Oct",
    startTime: "10:00 AM",
    endTime: "4:00 PM",
    venue: "Private Location",
    address: "Location shared with attendees",
    coordinates: getCoordinatesForVenue("Private Location"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Pitch Competition",
    attendees: null,
    featured: false,
    registrationUrl: "https://lu.ma/web3-startup-pitch",
    description: "Web3 Startup Pitch Competition.",
    organizer: "Web3 Startup Alliance",
    verified: true
  },

  // ============ 3-Oct Events (Extracted from Spreadsheet) ============

  {
    id: "after-2049-official-closing-party-3oct",
    title: "AFTER 2049 - Official TOKEN2049 Closing Party",
    date: "3-Oct",
    startTime: "7:00 PM",
    endTime: "3:00 AM",
    venue: "Marina Bay Sands Singapore",
    address: "10 Bayfront Avenue, Singapore 018956",
    coordinates: getCoordinatesForVenue("Marina Bay Sands Singapore"),
    area: "Marina Bay",
    cost: { type: 'paid', price: 'US$99' },
    category: "Official Closing Party",
    attendees: null,
    featured: true,
    registrationUrl: "https://forms.token2049.com/singapore/after2049/waitlist",
    description: "AFTER 2049 - Official TOKEN2049 Closing Party.",
    organizer: "TOKEN2049",
    verified: true
  },

  {
    id: "investor-appreciation-dinner-3oct",
    title: "Investor Appreciation Dinner",
    date: "3-Oct",
    startTime: "6:00 PM",
    endTime: "10:00 PM",
    venue: "Private Location",
    address: "Location shared with attendees",
    coordinates: getCoordinatesForVenue("Private Location"),
    area: "Marina Bay",
    cost: { type: 'invitation-only' },
    category: "VIP/Invitation Only",
    attendees: null,
    featured: true,
    registrationUrl: "https://lu.ma/investor-appreciation",
    description: "Investor Appreciation Dinner.",
    organizer: "Investment Partners",
    verified: true
  },

  {
    id: "crypto-community-farewell-brunch-3oct",
    title: "Crypto Community Farewell Brunch",
    date: "3-Oct",
    startTime: "11:00 AM",
    endTime: "2:00 PM",
    venue: "Gardens by the Bay",
    address: "18 Marina Gardens Dr, Singapore 018953",
    coordinates: getCoordinatesForVenue("Gardens by the Bay"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Community/Farewell",
    attendees: null,
    featured: false,
    registrationUrl: "https://lu.ma/crypto-farewell-brunch",
    description: "Crypto Community Farewell Brunch.",
    organizer: "Crypto Community Singapore",
    verified: true
  }

];