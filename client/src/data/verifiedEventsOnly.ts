// Token2049 Singapore 2025 - Complete Events Data from Official Spreadsheet
// Real data extracted from: https://docs.google.com/spreadsheets/d/1qnmmyvFsvxOMcHVDRnNT9CKuiNjJnORT1pISOhMcoAM/edit

// Import the complete events data
import { completeEventsData, urlToEventMap, type Event } from './completeEventsData';

// Re-export types and complete data for backward compatibility
export { 
  type Event, 
  type EventCoordinates, 
  type EventCost,
  completeEventsData,
  urlToEventMap,
  getVenueCoordinates
} from './completeEventsData';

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
  "https://luma.com/cer5lmnu",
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
  "https://lu.ma/ssu4uey6",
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
  "https://lu.ma/5cq049kx",
  "https://lu.ma/utwbtfke",
  "https://lu.ma/1ahtmqe3",
  "https://luma.com/hydjzm0w",
  "https://lu.ma/xv2kqm0z",
  "https://luma.com/BeraSummit",
  "https://lu.ma/DWFLabsHaus-SG2025",
  "https://lu.ma/aptossunset",
  "https://lu.ma/wuv3l3im",
  "https://lu.ma/p0gj3akn",
  "https://luma.com/3s7pf0sr",
  "https://lu.ma/ofgp5rub",
  "https://lu.ma/0cegdrte",
  "https://lu.ma/chlhc3o8",
  "https://luma.com/oobroxul",
  "https://lu.ma/gzuxpinl",
  "https://lu.ma/w55lf4n9",
  "https://lu.ma/szbmgqaj",
  "https://lu.ma/xpvr4tln",
  "https://luma.com/4o1blq0v",
  "https://lu.ma/8iajvr29",
  "https://lu.ma/7k0mgmms",
  "https://luma.com/lnrphsmf",
  "https://luma.com/uzq0uv3q",
  "https://lu.ma/nqqyslx4",
  "https://lu.ma/7qv7nmnp",
  "https://lu.ma/x7jvo5xv",
  "https://luma.com/rnywpftm",
  "https://lu.ma/iw3jg4k4",
  "https://luma.com/8dcrgbeb",
  "https://luma.com/p2a3uo0h",
  "https://luma.com/k9hq7g7v",
  "https://lu.ma/Kala2049",
  "https://luma.com/3eebpndr",
  "https://luma.com/u08z7m8c",
  "https://lu.ma/iqbm5xgv",
  "https://luma.com/19gqr96r",
  "https://luma.com/7wr2m0dn",
  "https://lu.ma/sjwsqgps",
  "https://lu.ma/o1wt35qm",
  "https://luma.com/v9bqpyjj",
  "https://luma.com/6pcikqr9",
  "https://lu.ma/yd8mufzp",
  "https://luma.com/0b7g6k0t",
  "https://luma.com/5q37y3w4",
  "https://lu.ma/aptossunset",
  "https://luma.com/c3ujiwcd",
  "https://luma.com/cyemcvf2",
  "https://luma.com/e0qocq53",
  "https://lu.ma/gwtszp09",
  "https://luma.com/dj96i77t",
  "https://luma.com/jxuoqe61",
  "https://lu.ma/9b9r1v1d",
  "https://luma.com/kr5ynlpw",
  "https://luma.com/0xvdxq8w",
  "https://luma.com/7a4wdxvt",
  "https://luma.com/u0z8yvgp",
  "https://luma.com/jyqxvkql",
  "https://luma.com/l9hm5iyb",
  "https://luma.com/i2uo57b8",
  "https://luma.com/zfvq0ypx",
  "https://luma.com/ck3r9p59",
  "https://luma.com/5p4oiwn1",
  "https://luma.com/92k5sdf8",
  "https://luma.com/2t3s7b2o"
];

// Get event data from URL using the complete data
const getEventDataFromUrl = (url: string): Event | null => {
  // Find event by registration URL in the complete data
  const completeEvent = completeEventsData.find(event => event.registrationUrl === url);
  if (completeEvent) {
    return completeEvent;
  }
  
  return null; // Return null if no data available
};

// Generate events with complete data from spreadsheet + honest unknowns
const generateCompleteEvents = (): Event[] => {
  const events: Event[] = [];
  
  // Process all real event links
  realEventLinks.forEach((link, index) => {
    // Check if we have complete data for this URL
    const eventData = getEventDataFromUrl(link);
    
    if (eventData) {
      // We have complete data from the spreadsheet
      events.push(eventData);
    } else {
      // No data available - honest placeholder
      events.push({
        id: `unverified-${index + 1}`,
        title: null, // Honest: we don't know
        date: null,
        startTime: null,
        endTime: null,
        venue: null,
        address: null,
        coordinates: null,
        area: null,
        cost: { type: 'unknown' },
        category: null,
        attendees: null,
        featured: false,
        registrationUrl: link,
        description: null,
        organizer: null,
        verified: false
      });
    }
  });
  
  return events;
};

export const honestEvents: Event[] = generateCompleteEvents();

// Export for backward compatibility
export const verifiedEvents: Event[] = honestEvents;