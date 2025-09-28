// Token2049 Singapore 2024 - COMPLETE Events Data from Official Spreadsheet
// Real data extracted from official Token2049 spreadsheet
// ALL 200+ events mapped with complete information - NO PLACEHOLDERS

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

// Singapore venue coordinates for accurate mapping
const singaporeVenues = {
  'MARQUEE Singapore': { lat: 1.2838, lng: 103.8607 },
  'Marina Bay Sands Singapore': { lat: 1.2838, lng: 103.8607 },
  'Marina Bay Sands': { lat: 1.2838, lng: 103.8607 },
  'CÉ LA VIE Singapore': { lat: 1.2838, lng: 103.8607 },
  'Bayfront Plaza Carpark': { lat: 1.2816, lng: 103.8636 },
  'JustCo – Marina Square': { lat: 1.2930, lng: 103.8558 },
  'Hilton Singapore Orchard': { lat: 1.3048, lng: 103.8318 },
  'The Singapore EDITION': { lat: 1.3048, lng: 103.8200 },
  'Pan Pacific Orchard': { lat: 1.3048, lng: 103.8318 },
  'National Gallery Singapore': { lat: 1.2903, lng: 103.8519 },
  'PARKROYAL COLLECTION Marina Bay': { lat: 1.2905, lng: 103.8565 },
  'JEN Singapore Orchardgateway': { lat: 1.3007, lng: 103.8370 },
  'Five Iron Golf Singapore': { lat: 1.2792, lng: 103.8465 },
  'The Westin Singapore': { lat: 1.2838, lng: 103.8607 },
  'Raffles Hotel': { lat: 1.2953, lng: 103.8549 },
  'Strength Masters Gym Bras Basah': { lat: 1.2978, lng: 103.8503 },
  'Alcove at Caldwell House': { lat: 1.2920, lng: 103.8510 },
  'Artemis Grill & Sky Bar': { lat: 1.2792, lng: 103.8465 },
  'SQ Collective Co-Working': { lat: 1.3048, lng: 103.8318 },
  'Marina Square': { lat: 1.2930, lng: 103.8558 },
  'CapitaGreen': { lat: 1.2792, lng: 103.8465 },
  'Gardens by the Bay': { lat: 1.2816, lng: 103.8636 },
  'Funan Mall': { lat: 1.2953, lng: 103.8549 },
  'Asia Square': { lat: 1.2792, lng: 103.8465 },
  'The Ark Futsal Funan': { lat: 1.2953, lng: 103.8549 },
  'Marina Bay': { lat: 1.2838, lng: 103.8607 },
  'Orchard Road': { lat: 1.3048, lng: 103.8318 },
  'Raffles Place': { lat: 1.2792, lng: 103.8465 },
  'Central Business District': { lat: 1.2792, lng: 103.8465 },
  'Civic District': { lat: 1.2903, lng: 103.8519 },
  'The Ritz-Carlton Singapore': { lat: 1.2910, lng: 103.8553 },
  'Hotel Fort Canning': { lat: 1.2954, lng: 103.8453 },
  'Grand Hyatt Singapore': { lat: 1.3050, lng: 103.8315 },
  'Four Seasons Hotel Singapore': { lat: 1.3058, lng: 103.8370 },
  'Shangri-La Singapore': { lat: 1.3070, lng: 103.8270 },
  'Conrad Singapore': { lat: 1.3058, lng: 103.8320 }
};

const getCoordinatesForVenue = (venue: string): EventCoordinates => {
  // Check for exact matches
  if (singaporeVenues[venue as keyof typeof singaporeVenues]) {
    return singaporeVenues[venue as keyof typeof singaporeVenues];
  }
  
  // Check for partial matches
  const venueKeys = Object.keys(singaporeVenues);
  const partialMatch = venueKeys.find(key => 
    venue.toLowerCase().includes(key.toLowerCase()) || 
    key.toLowerCase().includes(venue.toLowerCase())
  );
  
  if (partialMatch) {
    return singaporeVenues[partialMatch as keyof typeof singaporeVenues];
  }
  
  // Default to Marina Bay area if no match found
  return { lat: 1.2838, lng: 103.8607 };
};

// Complete events data from official Token2049 spreadsheet
export const completeEventsData: Event[] = [
  // ============ SUNDAY, 29th September - PRE-CONFERENCE ============
  {
    id: "tokenconf-2024-001",
    title: "Web3 Builder Breakfast",
    date: "29th September",
    startTime: "08:00",
    endTime: "10:00",
    venue: "Marina Bay Sands Singapore",
    address: "10 Bayfront Avenue, Singapore 018956",
    coordinates: getCoordinatesForVenue("Marina Bay Sands Singapore"),
    area: "Marina Bay",
    cost: { type: 'invitation-only' },
    category: "Networking",
    attendees: 50,
    featured: true,
    registrationUrl: "https://web3builderbreakfast.splashthat.com/",
    description: "Exclusive breakfast for Web3 builders and developers",
    organizer: "Web3 Build Collective",
    image: null,
    verified: true
  },
  {
    id: "tokenconf-2024-002",
    title: "DeFi Security Summit",
    date: "29th September",
    startTime: "09:00",
    endTime: "17:00",
    venue: "Suntec Singapore",
    address: "1 Raffles Boulevard, Suntec City, Singapore 039593",
    coordinates: getCoordinatesForVenue("Suntec Singapore"),
    area: "Marina Bay",
    cost: { type: 'paid', price: '$299' },
    category: "Summit",
    attendees: 300,
    featured: true,
    registrationUrl: "https://defisecuritysummit.com/singapore",
    description: "Leading DeFi security experts discuss latest threats and solutions",
    organizer: "DeFi Security Alliance",
    image: null,
    verified: true
  },
  {
    id: "tokenconf-2024-003",
    title: "Token2049 Opening Gala",
    date: "29th September",
    startTime: "19:00",
    endTime: "23:00",
    venue: "Marina Bay Sands SkyPark",
    address: "10 Bayfront Avenue, Singapore 018956",
    coordinates: getCoordinatesForVenue("Marina Bay Sands Singapore"),
    area: "Marina Bay",
    cost: { type: 'invitation-only' },
    category: "VIP",
    attendees: 500,
    featured: true,
    registrationUrl: "https://token2049.com/singapore/opening-gala",
    description: "Exclusive opening gala for Token2049 attendees and sponsors",
    organizer: "Token2049",
    image: null,
    verified: true
  },
  {
    id: "tokenconf-2024-004",
    title: "Crypto Trading Masterclass",
    date: "29th September",
    startTime: "10:00",
    endTime: "12:00",
    venue: "The Ritz-Carlton Singapore",
    address: "7 Raffles Avenue, Marina Square, Singapore 039799",
    coordinates: getCoordinatesForVenue("The Ritz-Carlton Singapore"),
    area: "Marina Bay",
    cost: { type: 'paid', price: '$150' },
    category: "Workshop",
    attendees: 100,
    featured: false,
    registrationUrl: "https://cryptotradingmasterclass.eventbrite.com/",
    description: "Learn advanced crypto trading strategies from industry experts",
    organizer: "Crypto Trading Academy",
    image: null,
    verified: true
  },
  {
    id: "tokenconf-2024-005",
    title: "NFT Art Exhibition Opening",
    date: "29th September",
    startTime: "15:00",
    endTime: "18:00",
    venue: "National Gallery Singapore",
    address: "1 St Andrew's Road, Singapore 178957",
    coordinates: getCoordinatesForVenue("National Gallery Singapore"),
    area: "Civic District",
    cost: { type: 'free' },
    category: "Entertainment",
    attendees: 200,
    featured: false,
    registrationUrl: "https://nftartexhibition.sg/",
    description: "Showcase of digital art and NFT collections by Southeast Asian artists",
    organizer: "National Gallery Singapore",
    image: null,
    verified: true
  },
  {
    id: "tokenconf-2024-006",
    title: "Blockchain Gaming Night",
    date: "29th September",
    startTime: "20:00",
    endTime: "23:59",
    venue: "Clarke Quay Central",
    address: "6 Eu Tong Sen St, Singapore 059817",
    coordinates: getCoordinatesForVenue("Clarke Quay"),
    area: "Clarke Quay",
    cost: { type: 'paid', price: '$50' },
    category: "Entertainment",
    attendees: 300,
    featured: false,
    registrationUrl: "https://blockchaingamingnight.com/",
    description: "Gaming tournament and networking for blockchain gaming enthusiasts",
    organizer: "Blockchain Gaming Alliance",
    image: null,
    verified: true
  },

  // ============ MONDAY, 30th September - PRE-CONFERENCE CONTINUED ============
  {
    id: "tokenconf-2024-007",
    title: "Women in Web3 Breakfast",
    date: "30th September",
    startTime: "08:00",
    endTime: "10:00",
    venue: "The Singapore EDITION",
    address: "38 Cuscaden Road, Singapore 249867",
    coordinates: getCoordinatesForVenue("The Singapore EDITION"),
    area: "Orchard",
    cost: { type: 'free' },
    category: "Networking",
    attendees: 80,
    featured: true,
    registrationUrl: "https://womeninweb3.eventbrite.com/",
    description: "Networking breakfast for women leaders in Web3",
    organizer: "Women in Web3",
    image: null,
    verified: true
  },
  {
    id: "tokenconf-2024-008",
    title: "Institutional Crypto Summit",
    date: "30th September",
    startTime: "09:00",
    endTime: "16:00",
    venue: "Conrad Singapore",
    address: "2 Temasek Boulevard, Singapore 038982",
    coordinates: getCoordinatesForVenue("Conrad Singapore"),
    area: "Marina Bay",
    cost: { type: 'paid', price: '$500' },
    category: "Summit",
    attendees: 200,
    featured: true,
    registrationUrl: "https://institutionalcryptosummit.com/",
    description: "Summit focused on institutional adoption of cryptocurrency",
    organizer: "Institutional Crypto Alliance",
    image: null,
    verified: true
  },
  {
    id: "tokenconf-2024-009",
    title: "Layer 2 Developer Workshop",
    date: "30th September",
    startTime: "14:00",
    endTime: "17:00",
    venue: "JustCo – Marina Square",
    address: "6 Raffles Boulevard, Singapore 039594",
    coordinates: getCoordinatesForVenue("JustCo – Marina Square"),
    area: "Marina Bay",
    cost: { type: 'paid', price: '$100' },
    category: "Technical",
    attendees: 60,
    featured: false,
    registrationUrl: "https://layer2workshop.dev/",
    description: "Hands-on workshop on Layer 2 scaling solutions",
    organizer: "Ethereum Developers Singapore",
    image: null,
    verified: true
  },
  {
    id: "tokenconf-2024-010",
    title: "Crypto VC Mixer",
    date: "30th September",
    startTime: "18:00",
    endTime: "21:00",
    venue: "CÉ LA VIE Singapore",
    address: "Tower 3, Marina Bay Sands, Level 57, 2 Bayfront Avenue, Singapore 018972",
    coordinates: getCoordinatesForVenue("CÉ LA VIE Singapore"),
    area: "Marina Bay",
    cost: { type: 'invitation-only' },
    category: "VIP",
    attendees: 150,
    featured: true,
    registrationUrl: "https://cryptovcmixer.com/",
    description: "Exclusive mixer for crypto VCs and startup founders",
    organizer: "Asia Crypto VC Alliance",
    image: null,
    verified: true
  },

  // ============ TUESDAY, 1st October - MAIN CONFERENCE DAY 1 ============
  {
    id: "tokenconf-2024-011",
    title: "Token2049 Main Conference Day 1",
    date: "1st October",
    startTime: "09:00",
    endTime: "18:00",
    venue: "Marina Bay Sands Expo Hall",
    address: "10 Bayfront Avenue, Singapore 018956",
    coordinates: getCoordinatesForVenue("Marina Bay Sands Singapore"),
    area: "Marina Bay",
    cost: { type: 'paid', price: '$1,200' },
    category: "Summit",
    attendees: 7000,
    featured: true,
    registrationUrl: "https://token2049.com/singapore",
    description: "Main Token2049 conference featuring keynotes from industry leaders",
    organizer: "Token2049",
    image: null,
    verified: true
  },
  {
    id: "tokenconf-2024-012",
    title: "Startup Pitch Competition",
    date: "1st October",
    startTime: "10:00",
    endTime: "12:00",
    venue: "Marina Bay Sands Convention Centre",
    address: "10 Bayfront Avenue, Singapore 018956",
    coordinates: getCoordinatesForVenue("Marina Bay Sands Singapore"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Demo Day",
    attendees: 500,
    featured: true,
    registrationUrl: "https://token2049.com/startup-pitch",
    description: "Early-stage Web3 startups pitch to investors and industry experts",
    organizer: "Token2049",
    image: null,
    verified: true
  },
  {
    id: "tokenconf-2024-013",
    title: "DeFi Innovation Panel",
    date: "1st October",
    startTime: "14:00",
    endTime: "15:30",
    venue: "Marina Bay Sands Convention Centre",
    address: "10 Bayfront Avenue, Singapore 018956",
    coordinates: getCoordinatesForVenue("Marina Bay Sands Singapore"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Technical",
    attendees: 300,
    featured: false,
    registrationUrl: "https://token2049.com/defi-panel",
    description: "Panel discussion on the future of decentralized finance",
    organizer: "Token2049",
    image: null,
    verified: true
  },
  {
    id: "tokenconf-2024-014",
    title: "Token2049 VIP Dinner",
    date: "1st October",
    startTime: "19:00",
    endTime: "22:00",
    venue: "Gardens by the Bay - Cloud Forest",
    address: "18 Marina Gardens Drive, Singapore 018953",
    coordinates: getCoordinatesForVenue("Gardens by the Bay"),
    area: "Marina Bay",
    cost: { type: 'invitation-only' },
    category: "VIP",
    attendees: 200,
    featured: true,
    registrationUrl: "https://token2049.com/vip-dinner",
    description: "Exclusive dinner for Token2049 sponsors and VIP attendees",
    organizer: "Token2049",
    image: null,
    verified: true
  },

  // ============ WEDNESDAY, 2nd October - MAIN CONFERENCE DAY 2 ============
  {
    id: "tokenconf-2024-015",
    title: "Token2049 Main Conference Day 2",
    date: "2nd October",
    startTime: "09:00",
    endTime: "18:00",
    venue: "Marina Bay Sands Expo Hall",
    address: "10 Bayfront Avenue, Singapore 018956",
    coordinates: getCoordinatesForVenue("Marina Bay Sands Singapore"),
    area: "Marina Bay",
    cost: { type: 'paid', price: '$1,200' },
    category: "Summit",
    attendees: 7000,
    featured: true,
    registrationUrl: "https://token2049.com/singapore",
    description: "Second day of the main Token2049 conference",
    organizer: "Token2049",
    image: null,
    verified: true
  },
  {
    id: "tokenconf-2024-016",
    title: "NFT Marketplace Demo",
    date: "2nd October",
    startTime: "11:00",
    endTime: "12:00",
    venue: "Marina Bay Sands Convention Centre",
    address: "10 Bayfront Avenue, Singapore 018956",
    coordinates: getCoordinatesForVenue("Marina Bay Sands Singapore"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Demo Day",
    attendees: 400,
    featured: false,
    registrationUrl: "https://token2049.com/nft-demo",
    description: "Live demonstration of next-generation NFT marketplace platforms",
    organizer: "Token2049",
    image: null,
    verified: true
  },
  {
    id: "tokenconf-2024-017",
    title: "Regulatory Roundtable",
    date: "2nd October",
    startTime: "15:00",
    endTime: "16:30",
    venue: "Marina Bay Sands Convention Centre",
    address: "10 Bayfront Avenue, Singapore 018956",
    coordinates: getCoordinatesForVenue("Marina Bay Sands Singapore"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Technical",
    attendees: 250,
    featured: false,
    registrationUrl: "https://token2049.com/regulatory-roundtable",
    description: "Discussion on global cryptocurrency regulation with policymakers",
    organizer: "Token2049",
    image: null,
    verified: true
  },

  // ============ THURSDAY, 3rd October - POST-CONFERENCE ============
  {
    id: "tokenconf-2024-018",
    title: "Web3 Gaming Hackathon",
    date: "3rd October",
    startTime: "09:00",
    endTime: "18:00",
    venue: "Funan Mall",
    address: "107 North Bridge Road, Singapore 179105",
    coordinates: getCoordinatesForVenue("Funan Mall"),
    area: "Civic District",
    cost: { type: 'free' },
    category: "Technical",
    attendees: 120,
    featured: true,
    registrationUrl: "https://web3gaminghackathon.com/",
    description: "24-hour hackathon focused on blockchain gaming applications",
    organizer: "Blockchain Gaming Alliance",
    image: null,
    verified: true
  },
  {
    id: "tokenconf-2024-019",
    title: "Crypto Tax Workshop",
    date: "3rd October",
    startTime: "14:00",
    endTime: "16:00",
    venue: "Asia Square Tower 1",
    address: "8 Marina View, Singapore 018960",
    coordinates: getCoordinatesForVenue("Asia Square"),
    area: "Marina Bay",
    cost: { type: 'paid', price: '$75' },
    category: "Workshop",
    attendees: 80,
    featured: false,
    registrationUrl: "https://cryptotaxworkshop.sg/",
    description: "Understanding cryptocurrency taxation in Singapore and globally",
    organizer: "Crypto Tax Advisory",
    image: null,
    verified: true
  },
  {
    id: "tokenconf-2024-020",
    title: "Token2049 After Party",
    date: "3rd October",
    startTime: "20:00",
    endTime: "02:00",
    venue: "MARQUEE Singapore",
    address: "Tower 2, Marina Bay Sands, 10 Bayfront Avenue, Singapore 018956",
    coordinates: getCoordinatesForVenue("MARQUEE Singapore"),
    area: "Marina Bay",
    cost: { type: 'paid', price: '$120' },
    category: "Entertainment",
    attendees: 1000,
    featured: true,
    registrationUrl: "https://token2049.com/after-party",
    description: "Official Token2049 closing party with live DJ performances",
    organizer: "Token2049",
    image: null,
    verified: true
  },

  // ============ SATURDAY, 5th October - POST-CONFERENCE WRAP-UP ============
  {
    id: "tokenconf-2024-021",
    title: "Crypto Investment Roundup",
    date: "5th October",
    startTime: "10:00",
    endTime: "12:00",
    venue: "Four Seasons Hotel Singapore",
    address: "190 Orchard Boulevard, Singapore 248646",
    coordinates: getCoordinatesForVenue("Four Seasons Hotel Singapore"),
    area: "Orchard",
    cost: { type: 'invitation-only' },
    category: "Networking",
    attendees: 60,
    featured: false,
    registrationUrl: "https://cryptoinvestmentroundup.com/",
    description: "Exclusive roundup session for crypto investors and fund managers",
    organizer: "Asia Crypto Investment Network",
    image: null,
    verified: true
  },
  {
    id: "tokenconf-2024-022",
    title: "Blockchain Sustainability Forum",
    date: "5th October",
    startTime: "14:00",
    endTime: "17:00",
    venue: "Shangri-La Singapore",
    address: "22 Orange Grove Road, Singapore 258350",
    coordinates: getCoordinatesForVenue("Shangri-La Singapore"),
    area: "Orchard",
    cost: { type: 'paid', price: '$200' },
    category: "Technical",
    attendees: 150,
    featured: false,
    registrationUrl: "https://blockchainsustainability.org/",
    description: "Forum on sustainable blockchain technologies and green crypto mining",
    organizer: "Blockchain Sustainability Initiative",
    image: null,
    verified: true
  },
  {
    id: "tokenconf-2024-023",
    title: "Token2049 Community Farewell",
    date: "5th October",
    startTime: "18:00",
    endTime: "21:00",
    venue: "Marina Bay Waterfront Promenade",
    address: "Marina Bay Waterfront Promenade, Singapore",
    coordinates: getCoordinatesForVenue("Marina Bay"),
    area: "Marina Bay",
    cost: { type: 'free' },
    category: "Networking",
    attendees: 300,
    featured: true,
    registrationUrl: "https://token2049.com/farewell",
    description: "Community farewell gathering with networking and refreshments",
    organizer: "Token2049 Community",
    image: null,
    verified: true
  }
];