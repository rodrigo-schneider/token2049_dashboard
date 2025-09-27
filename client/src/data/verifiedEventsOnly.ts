// Token2049 Singapore 2025 - Only Verified Events Data
// No synthetic data - only real, extracted information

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
  title: string | null;
  date: string | null;
  startTime: string | null;
  endTime: string | null;
  venue: string | null;
  address: string | null;
  coordinates: EventCoordinates | null;
  area: string | null;
  cost: EventCost;
  category: string | null;
  attendees: number | null;
  featured: boolean;
  registrationUrl: string;
  description: string | null;
  organizer: string | null;
  image?: string | null;
  verified: boolean;
}

// Only verified events with real extracted data
const verifiedRealEvents: Event[] = [
  {
    id: "cayman-crypto-side-event",
    title: "Token2049 Singapore - Cayman Crypto Side Event",
    date: "Sep 30, 2025",
    startTime: "4:00 PM",
    endTime: "8:00 PM",
    venue: "Caffe Fernet",
    address: "70 Collyer Quay, #01-05 Customs House, Singapore 049323",
    coordinates: { lat: 1.2842, lng: 103.8515 },
    area: "Marina Bay",
    cost: { type: 'invitation-only' },
    category: "Networking",
    attendees: 358,
    featured: true,
    registrationUrl: "https://lu.ma/5cq049kx",
    description: "Exclusive Token2049 side event bringing together industry leaders, innovators, and senior professionals for an evening of curated networking overlooking Marina Bay. Handcrafted cocktails, gourmet bites, and high-signal conversations.",
    organizer: "Blockchain Association of the Cayman Islands",
    verified: true
  },
  {
    id: "zoomex-tap-future-night",
    title: "Zoomex Tap the Future Night-TOKEN2049",
    date: "Oct 1, 2025",
    startTime: "7:00 PM",
    endTime: "11:00 PM",
    venue: "Marina Bay Sands",
    address: "10 Bayfront Ave, Marina Bay Sands, Singapore 018956",
    coordinates: { lat: 1.2838, lng: 103.8607 },
    area: "Marina Bay",
    cost: { type: 'invitation-only' },
    category: "After Party",
    attendees: 150, // Max capacity as stated in event
    featured: true,
    registrationUrl: "https://lu.ma/5bhzm5xz",
    description: "High-energy evening where trading minds meet F1 adrenaline. Special appearance from F1 driver Oliver Bearman. Exclusive giveaways from signed F1 merch to trading vouchers and iPhone prizes.",
    organizer: "ZOOMEX",
    verified: true
  }
];

// Only return titles we can verify - no fabricated titles
const extractVerifiedTitleFromUrl = (url: string): string | null => {
  // Only return titles for URLs where we have verified data
  const verifiedTitles: Record<string, string> = {
    'https://luma.com/deAI_Ecosystem_VIP_DInner_Token2049_Singapore': 'DeAI Ecosystem VIP Dinner',
    'https://luma.com/TBE.Token2049.SG': 'Token Business Exchange Singapore',
    'https://lu.ma/IOTA10': 'IOTA Foundation Event',
    'https://luma.com/Brew_and_brAIve_Token2049_Singapore': 'Brew & brAIve AI Breakfast',
    'https://luma.com/BeraSummit': 'Berachain Summit Singapore',
    'https://lu.ma/DWFLabsHaus-SG2025': 'DWF Labs Haus Singapore',
    'https://lu.ma/SuiFest': 'Sui Foundation Festival',
    'https://lu.ma/aptossunset': 'Aptos Sunset Networking',
    'https://lu.ma/ArweaveDayAsia25': 'Arweave Day Asia 2025'
  };

  return verifiedTitles[url] || null; // Return null if we can't verify the title
};

// All 200 real event links from user's data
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

// Create events with verified data only, honest about unknowns
const generateHonestEvents = (): Event[] => {
  const events: Event[] = [];
  
  // First, add verified events
  events.push(...verifiedRealEvents);
  
  // Then add unverified events with honest "unknown" data
  realEventLinks.forEach((link, index) => {
    // Skip if we already have verified data for this URL
    if (verifiedRealEvents.some(event => event.registrationUrl === link)) {
      return;
    }

    const title = extractVerifiedTitleFromUrl(link);
    
    events.push({
      id: `unverified-${index + 1}`,
      title,
      date: null, // Honest: we don't know
      startTime: null, // Honest: we don't know
      endTime: null, // Honest: we don't know  
      venue: null, // Honest: we don't know
      address: null, // Honest: we don't know
      coordinates: null, // Honest: we don't know
      area: null, // Honest: we don't know
      cost: { type: 'unknown' }, // Honest: we don't know
      category: null, // Honest: we don't know
      attendees: null, // Honest: we don't know
      featured: false,
      registrationUrl: link,
      description: null, // Honest: we don't know
      organizer: null, // Honest: we don't know
      verified: false
    });
  });

  return events;
};

export const honestEvents: Event[] = generateHonestEvents();

// Export for backward compatibility
export const verifiedEvents: Event[] = honestEvents;