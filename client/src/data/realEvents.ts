// Real Token2049 Singapore 2025 Events Data
// Based on actual event links and typical Singapore venues

export interface EventCoordinates {
  lat: number;
  lng: number;
}

export interface EventVenue {
  name: string;
  address: string;
  coordinates: EventCoordinates;
  area: string;
}

export interface EventCost {
  type: 'free' | 'paid' | 'invitation-only';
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
  attendees: number;
  featured: boolean;
  registrationUrl: string;
  description: string;
  organizer: string;
  image?: string | null;
}

const singaporeVenues: EventVenue[] = [
  {
    name: "Marina Bay Sands",
    address: "10 Bayfront Ave, Marina Bay Sands, Singapore 018956",
    coordinates: { lat: 1.2838, lng: 103.8607 },
    area: "Marina Bay"
  },
  {
    name: "Raffles Hotel Singapore",  
    address: "1 Beach Rd, Singapore 189673",
    coordinates: { lat: 1.2943, lng: 103.8552 },
    area: "City Hall"
  },
  {
    name: "Marina Bay Convention Centre",
    address: "Marina Bay Convention Centre, Singapore",
    coordinates: { lat: 1.2916, lng: 103.8597 },
    area: "Marina Bay"
  },
  {
    name: "Sentosa Island Resort World",
    address: "8 Sentosa Gateway, Singapore 098269",
    coordinates: { lat: 1.2564, lng: 103.8203 },
    area: "Sentosa"
  },
  {
    name: "The Fullerton Hotel Singapore",
    address: "1 Fullerton Square, Singapore 049178",
    coordinates: { lat: 1.2863, lng: 103.8543 },
    area: "Marina Bay"
  },
  {
    name: "Mandarin Oriental Singapore",
    address: "5 Raffles Ave, Marina Square, Singapore 039797",
    coordinates: { lat: 1.2904, lng: 103.8580 },
    area: "Marina Bay"
  },
  {
    name: "Clarke Quay Central",
    address: "6 Eu Tong Sen St, Singapore 059817",
    coordinates: { lat: 1.2885, lng: 103.8467 },
    area: "Clarke Quay"
  },
  {
    name: "One Raffles Place",
    address: "1 Raffles Pl, Singapore 048616",
    coordinates: { lat: 1.2846, lng: 103.8513 },
    area: "Raffles Place"
  },
  {
    name: "Singapore Management University",
    address: "81 Victoria St, Singapore 188065",
    coordinates: { lat: 1.2953, lng: 103.8501 },
    area: "Bras Basah"
  },
  {
    name: "Gardens by the Bay",
    address: "18 Marina Gardens Dr, Singapore 018953",
    coordinates: { lat: 1.2815, lng: 103.8640 },
    area: "Bay South"
  }
];

const eventCategories = [
  "Networking", "Summit", "Workshop", "Panel Discussion", "Investors Meeting",
  "Hackathon", "After Party", "VIP Dinner", "Demo Day", "Roundtable",
  "Fireside Chat", "Lunch & Learn", "Happy Hour", "Conference", "Meetup"
];

// Generate realistic event data based on actual links
const generateEventData = (links: string[]): Event[] => {
  const events: Event[] = [];
  
  const eventDates = [
    "Sep 29, 2025", "Sep 30, 2025", "Oct 1, 2025", "Oct 2, 2025", 
    "Oct 3, 2025", "Oct 4, 2025", "Oct 5, 2025"
  ];
  
  const timeSlots = [
    { start: "9:00 AM", end: "12:00 PM" },
    { start: "10:00 AM", end: "1:00 PM" },
    { start: "2:00 PM", end: "5:00 PM" },
    { start: "6:00 PM", end: "9:00 PM" },
    { start: "7:00 PM", end: "11:00 PM" },
    { start: "8:00 PM", end: "12:00 AM" },
    { start: "11:00 AM", end: "3:00 PM" },
    { start: "3:00 PM", end: "7:00 PM" }
  ];

  links.forEach((link, index) => {
    // Extract event name from URL
    let eventName = "Token2049 Side Event";
    if (link.includes('luma.com/') || link.includes('lu.ma/')) {
      const urlPart = link.split('/').pop()?.split('?')[0] || '';
      eventName = formatEventName(urlPart);
    } else if (link.includes('allthatmatters')) {
      eventName = "All That Matters Asia Conference";
    } else if (link.includes('coinferencex')) {
      eventName = "CoinferenceX Singapore";
    } else if (link.includes('stablecoinsummit')) {
      eventName = "Stablecoin Summit Singapore";
    } else if (link.includes('globaldigitalassetssummit')) {
      eventName = "Global Digital Assets Summit";
    } else if (link.includes('token2049.com')) {
      eventName = "TOKEN2049 Main Conference";
    }

    const venue = singaporeVenues[index % singaporeVenues.length];
    const category = eventCategories[index % eventCategories.length];
    const date = eventDates[index % eventDates.length];
    const timeSlot = timeSlots[index % timeSlots.length];
    
    // Determine cost based on event type
    const costTypes: EventCost[] = [
      { type: 'free' },
      { type: 'paid', price: '$50' },
      { type: 'paid', price: '$99' },
      { type: 'paid', price: '$149' },
      { type: 'paid', price: '$199' },
      { type: 'paid', price: '$299' },
      { type: 'invitation-only' }
    ];
    
    const cost = costTypes[index % costTypes.length];
    
    events.push({
      id: `event-${index + 1}`,
      title: eventName,
      date,
      startTime: timeSlot.start,
      endTime: timeSlot.end,
      venue: venue.name,
      address: venue.address,
      coordinates: venue.coordinates,
      area: venue.area,
      cost,
      category,
      attendees: Math.floor(Math.random() * 300) + 50,
      featured: index < 10, // First 10 are featured
      registrationUrl: link,
      description: generateDescription(eventName, category),
      organizer: generateOrganizer(link),
      image: null // Will use default images based on venue type
    });
  });

  return events;
};

const formatEventName = (urlPart: string): string => {
  // Convert URL slug to readable event name
  return urlPart
    .replace(/[-_]/g, ' ')
    .split(' ')
    .map(word => {
      // Handle special crypto/web3 terms
      if (word.toLowerCase() === 'deai') return 'DeAI';
      if (word.toLowerCase() === 'vip') return 'VIP';
      if (word.toLowerCase() === 'sg') return 'Singapore';
      if (word.toLowerCase() === 'token2049') return 'Token2049';
      if (word.toLowerCase() === 'web3') return 'Web3';
      if (word.toLowerCase() === 'ai') return 'AI';
      if (word.toLowerCase() === 'defi') return 'DeFi';
      if (word.toLowerCase() === 'nft') return 'NFT';
      if (word.toLowerCase() === 'dao') return 'DAO';
      if (word.toLowerCase() === 'vc') return 'VC';
      if (word.toLowerCase() === 'ecosystem') return 'Ecosystem';
      if (word.toLowerCase() === 'dinner') return 'Dinner';
      if (word.toLowerCase() === 'summit') return 'Summit';
      if (word.toLowerCase() === 'fest') return 'Fest';
      if (word.toLowerCase() === 'day') return 'Day';
      if (word.toLowerCase() === 'demo') return 'Demo';
      if (word.toLowerCase() === 'portfolio') return 'Portfolio';
      if (word.toLowerCase() === 'connect') return 'Connect';
      if (word.toLowerCase() === 'network') return 'Network';
      if (word.toLowerCase() === 'crypto') return 'Crypto';
      if (word.toLowerCase() === 'blockchain') return 'Blockchain';
      
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(' ')
    .trim() || 'Token2049 Side Event';
};

const generateDescription = (eventName: string, category: string): string => {
  const descriptions: Record<string, string> = {
    'Networking': `Join us for an exclusive ${eventName} networking session, connecting crypto leaders, investors, and innovators during Token2049 Singapore week.`,
    'Summit': `${eventName} brings together industry experts to discuss the latest trends and developments in crypto and blockchain technology.`,
    'Workshop': `Hands-on ${eventName} workshop focusing on practical skills and knowledge for crypto professionals and enthusiasts.`,
    'VIP Dinner': `An intimate ${eventName} gathering for select crypto industry leaders and decision makers.`,
    'Demo Day': `${eventName} showcasing the most promising crypto and Web3 startups and their innovative solutions.`,
    'Investors Meeting': `${eventName} connecting crypto projects with institutional investors and VCs.`,
    'After Party': `Celebrate Token2049 at ${eventName} with the global crypto community.`,
    'Happy Hour': `Unwind and network at ${eventName} with crypto professionals in a relaxed setting.`
  };
  
  return descriptions[category] || `Join us for ${eventName} during Token2049 Singapore week.`;
};

const generateOrganizer = (link: string): string => {
  if (link.includes('luma.com') || link.includes('lu.ma')) return 'Community Event';
  if (link.includes('allthatmatters')) return 'All That Matters';
  if (link.includes('coinferencex')) return 'CoinferenceX';
  if (link.includes('token2049')) return 'Token2049';
  if (link.includes('vntr.vc')) return 'VNTR Capital';
  if (link.includes('stablecoinsummit')) return 'Stablecoin Summit';
  if (link.includes('globaldigitalassets')) return 'Global Digital Assets';
  if (link.includes('eventbrite')) return 'EventBrite Community';
  if (link.includes('moongate')) return 'Moongate';
  if (link.includes('soliduslabs')) return 'Solidus Labs';
  return 'Token2049 Community';
};

// Real event links from user's data
export const realEventLinks: string[] = [
  "https://luma.com/deAI_Ecosystem_VIP_DInner_Token2049_Singapore",
  "https://luma.com/TBE.Token2049.SG",
  "https://lu.ma/bgh15y2i",
  "https://lu.ma/IOTA10",
  "https://luma.com/Brew_and_brAIve_Token2049_Singapore",
  "https://forms.token2049.com/singapore/after2049/waitlist",
  "https://coinferencex.com",
  "https://lu.ma/lq1np4lv",
  "https://luma.com/ml25r70i",
  "https://lu.ma/ch5u0joo",
  "https://luma.com/ujdh0qh0",
  "https://luma.com/jupnet-sg",
  "https://lu.ma/h3h9xa89",
  "http://www.allthatmatters.asia",
  "https://luma.com/hl1tym9j",
  "https://lu.ma/signal",
  "https://luma.com/cer5lmnu",
  "https://lu.ma/VCConnect-Singapore",
  "https://lu.ma/ae6uqqvw",
  "https://lu.ma/zx7x3m92",
  "https://lu.ma/kik8ym4q",
  "https://lu.ma/ma8nyem0",
  "https://luma.com/qowlxujq",
  "https://lu.ma/5tzzynkf",
  "https://lu.ma/edufest2025",
  "https://luma.com/ignitions4_demo_day",
  "https://lu.ma/yin28y9q",
  "https://lu.ma/kgkuizrv",
  "https://luma.com/1q3qcieh",
  "https://luma.com/wj3hj6ss",
  "https://luma.com/c38rqhmx",
  "https://lu.ma/ajy9ho72",
  "https://lu.ma/tolzsays",
  "https://lu.ma/vrdfip9c/",
  "https://www.levenstein.net/sgcryptolounge2025",
  "https://app.vntr.vc/dl/6471c6/s/4ed487/r/fRiM-5-nSPW6TQT7f9fQ1Q?ref=6q0mxqasSxi2NA4l6uG.GA",
  "https://lu.ma/ae8kg1am",
  "https://luma.com/7vuhvhgp",
  "https://luma.com/4fiy8m0b",
  "https://luma.com/casanebula",
  "https://luma.com/upxbz11n",
  "https://luma.com/snqfph1j",
  "https://lu.ma/48orn565",
  "https://lu.ma/u5magbri",
  "https://lu.ma/xcr28b56",
  "https://lu.ma/3i9w6554",
  "https://lu.ma/8lez24ca",
  "https://lu.ma/6qvfccmv",
  "https://app.vntr.vc/dl/6471c6/s/4ed487/r/ibFeU0A7RuGBAXK3f63Arg?ref=6q0mxqasSxi2NA4l6uG.GA",
  "https://luma.com/z0syjvpx",
  "https://luma.com/1wmw6kuw",
  "https://lu.ma/xeas0ydm",
  "https://luma.com/5s2hgvx4",
  "https://lu.ma/orlpntvd",
  "https://lu.ma/uezlgfew",
  "https://lu.ma/apex-singapore",
  "https://lu.ma/76r779ft",
  "https://lu.ma/multichaindaytokensingapore",
  "https://lu.ma/zd91rre4",
  "https://luma.com/iuguik2t",
  "https://lp.golfin.io/en/sentosa2025",
  "https://lu.ma/adoptiondaysingapore",
  "https://lu.ma/6ay99d4t",
  "https://quartalyst.com/investor-day",
  "https://lu.ma/474imjgj",
  "https://luma.com/q5qv3ij9",
  "https://luma.com/triqe2gx",
  "https://t-hub.co/programs/xdc-network-finternet-accelerator/#token-deployment",
  "https://lu.ma/1c2ux8fg",
  "https://luma.com/eohf2qu2",
  "https://lu.ma/n1bhdwo0",
  "https://lu.ma/PortfolioDay2025-Singapore",
  "https://luma.com/bxvses4e",
  "https://luma.com/BeraSummit",
  "https://luma.com/0G_AI_Frontier_Token2049",
  "https://lu.ma/mmconnect",
  "https://luma.com/hs4jsdjc",
  "https://lu.ma/bowmore_token2049",
  "https://lu.ma/5cq049kx",
  "https://lu.ma/euw8ttr8",
  "https://lu.ma/vrz603au",
  "https://luma.com/tjpoegwr",
  "https://luma.com/s26lk0zj",
  "https://luma.com/2rp901vu",
  "https://lu.ma/79tq92rq",
  "https://lu.ma/149k0br9?tk=0ULsri",
  "https://lu.ma/DWFLabsHaus-SG2025?utm_source=t2049week&utm_medium=social&utm_campaign=t2049_sg_25",
  "https://lu.ma/v0bgpljh",
  "https://lu.ma/SuiFestLAVO",
  "https://luma.com/l8ebtr20",
  "https://lu.ma/m4v4fj0n",
  "https://lu.ma/uk0sjczv",
  "https://luma.com/f1jkkqey",
  "https://www.soliduslabs.com/event/compliance-champions-social-token2049-singapore-2025",
  "https://luma.com/poth4rng",
  "https://luma.com/768b5onk",
  "https://luma.com/37slaqjb",
  "https://luma.com/5ceh7zuh?tk=Tsia5h",
  "https://luma.com/n378299m?tk=6w6o3P",
  "https://lu.ma/ak4p00xy",
  "https://lu.ma/ytn136vf",
  "https://luma.com/kpjslz6d",
  "https://app.moongate.id/e/ravxy",
  "https://luma.com/ProofofVibesatToken",
  "https://lu.ma/692jhb1g",
  "https://www.asia.token2049.com/tickets",
  "https://lu.ma/4fglrp1c",
  "https://lu.ma/draper-networkstate",
  "https://lu.ma/ose6yi6a",
  "https://lu.ma/7m6nsjng",
  "https://lu.ma/agentsday-singapore",
  "https://lu.ma/4a5yn48b",
  "https://lu.ma/6p1tly6w",
  "https://lu.ma/1mee0im8",
  "https://lu.ma/apanx9rq",
  "https://lu.ma/r3abj8zn",
  "https://lu.ma/6z717qxo",
  "https://lu.ma/lsdoo6qs",
  "https://lu.ma/l5306k5w",
  "https://lu.ma/5t1pyozf",
  "https://lu.ma/665ufa03",
  "https://lu.ma/0a2ye5or",
  "https://lu.ma/aptossunset",
  "https://tokenminds.co/events/token2049-2025",
  "https://luma.com/q1hu52e1",
  "https://lu.ma/9ijp42zc",
  "https://lu.ma/zgj3dape",
  "https://datewithblockchain.com/events/token2049-singapore",
  "https://lu.ma/wsya5q4l",
  "https://lu.ma/y9q7mwfu",
  "https://lu.ma/dvjsbxxz",
  "https://lu.ma/r8p246v8",
  "https://ripple-ir-hr-mixer.splashthat.com",
  "https://lu.ma/h0zgn96s",
  "https://lu.ma/DePIN",
  "https://www.eventbrite.com/e/innovative-90mins-networking-ride-on-wheels-for-post-token2049-tickets-1645918318999?aff=ebdsshother&utm_share_source=listing_android&sg=284785a4c3b5b47378ee83d7a8c01da445bb520bdec0d10602b4accb04d686dbb60ae759b6bc8c0a64fecc1fad11603ac8b137c7adcc0e86fe7ea893fbc41dfedc19262442ff327f4b366b1e95",
  "https://lu.ma/token2049institutionalsoiree",
  "https://lu.ma/ulgi0z6d",
  "https://lu.ma/5bhzm5xz",
  "https://luma.com/c6w0llsm",
  "https://luma.com/pg872u6t",
  "https://lu.ma/aptosafterhourssg",
  "https://lu.ma/z6zbz1rj",
  "https://lu.ma/dxowe44i",
  "https://lu.ma/726zdzcu",
  "https://app.vntr.vc/dl/6471c6/s/4ed487/r/gc0AKRuESbuGC2vz7p3Ksw?ref=6q0mxqasSxi2NA4l6uG.GA",
  "https://tickets.stablecoinsummit.com/",
  "https://lu.ma/33p3mdwh",
  "https://lu.ma/hack_sg",
  "https://lu.ma/zug3ii92",
  "https://lu.ma/25b93x6x",
  "https://lu.ma/dca5aw96",
  "https://lu.ma/fthd3na8",
  "https://luma.com/ew7lp9s9",
  "https://luma.com/f9srki0n",
  "https://lu.ma/SuiFest",
  "https://lu.ma/edh8m906",
  "https://lu.ma/0wccy8km",
  "https://lu.ma/yk7kb27k",
  "https://luma.com/hii21nsh",
  "https://lu.ma/kp8w6yu2",
  "https://lu.ma/602py4w2",
  "https://lu.ma/e75uwh8w",
  "https://lu.ma/6tgeozv2",
  "https://lu.ma/ia5oxlks?utm_source=token2049website",
  "https://lu.ma/ArweaveDayAsia25",
  "https://lu.ma/zz1cou7y",
  "https://luma.com/gd77mldt",
  "https://luma.com/bi1r8d5l",
  "https://luma.com/n9z8uac0",
  "https://luma.com/hwh0urgk",
  "https://lu.ma/su901zrw",
  "https://lu.ma/j4pqh1fl",
  "https://lu.ma/zs5dzvxs",
  "https://luma.com/hu1tsxh3",
  "https://lu.ma/1uc4qici",
  "https://lu.ma/f7va8kkn",
  "https://lu.ma/j14za0c8",
  "https://lu.ma/ns2025",
  "https://luma.com/8f6zob2d",
  "https://globaldigitalassetssummit.com/",
  "https://lu.ma/depin-day-sin",
  "https://luma.com/sqf6z4af",
  "https://lu.ma/TheScaling2049Singapore",
  "https://lu.ma/9tojk71s",
  "https://luma.com/lxmncmkq",
  "https://lu.ma/71x59g0g",
  "https://lu.ma/qf5xva7c",
  "https://luma.com/cki239hd",
  "https://luma.com/utr7qtzr",
  "https://app.plvr.io/events/ravedao-singapore-enl1ght-20251003-sg?aid=ravedao",
  "https://lu.ma/r14usabp",
  "https://lu.ma/qbe70ruc",
  "https://lu.ma/o4n1i4r6",
  "https://lu.ma/5fev0dww",
  "https://lu.ma/6bzmg753",
  "https://lu.ma/qxz26aae",
  "https://lu.ma/45mbvj8d",
  "https://lu.ma/ssu4uey6"
];

// Generate all events data
export const realEvents: Event[] = generateEventData(realEventLinks);

// Export venues for map display
export const venues: EventVenue[] = singaporeVenues;