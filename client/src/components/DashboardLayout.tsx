import { useState, lazy, Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Grid3X3, 
  List, 
  MapPin,
  Filter,
  SlidersHorizontal,
  X,
  Linkedin,
  Instagram
} from "lucide-react";
import Header from "./Header";
import HeroSection from "./HeroSection";
import SearchBar from "./SearchBar";
import FilterSidebar from "./FilterSidebar";
import EventCard from "./EventCard";
import TeamSection from "./TeamSection";
import LeafletMapView from "./LeafletMapView";

// Lazy load heavy components for better performance

// Import complete events data - ALL 200+ events from official Token2049 spreadsheet
import { completeEventsData as realEvents, type Event } from "../data/completeEventsData";

// Import images
import rooftopImage from "@assets/generated_images/Rooftop_networking_venue_Singapore_9080e299.png";
import ballroomImage from "@assets/generated_images/VIP_summit_ballroom_venue_f137dde9.png";
import conventionImage from "@assets/generated_images/Marina_Bay_convention_center_9d66ffba.png";
import moicLogo from "@assets/MOIC_Logo_Blue_1758993398796.png";

type ViewMode = 'grid' | 'list' | 'map';

export default function DashboardLayout() {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState({
    freeOnly: false,
    regions: [] as string[],
    priceRanges: [] as string[],
    timeSlots: [] as string[],
    dateRange: null as { start: string; end: string } | null
  });
  const [displayCount, setDisplayCount] = useState(50);

  // Use real events data from Token2049 Singapore
  const events = realEvents;

  const handleShareEvent = (eventId: string) => {
    console.log(`Sharing event ${eventId}`);
    // todo: remove mock functionality - implement real sharing
  };

  const handleRegisterEvent = (url: string) => {
    console.log(`Opening registration: ${url}`);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    console.log(`Searching for: ${query}`);
  };

  const handleFilterChange = (filterType: string, value: any) => {
    setActiveFilters(prev => {
      const newFilters = { ...prev };
      switch (filterType) {
        case 'freeOnly':
          newFilters.freeOnly = value;
          break;
        case 'regions':
          if (newFilters.regions.includes(value)) {
            newFilters.regions = newFilters.regions.filter(r => r !== value);
          } else {
            newFilters.regions = [...newFilters.regions, value];
          }
          break;
        case 'priceRanges':
          if (newFilters.priceRanges.includes(value)) {
            newFilters.priceRanges = newFilters.priceRanges.filter(p => p !== value);
          } else {
            newFilters.priceRanges = [...newFilters.priceRanges, value];
          }
          break;
        case 'timeSlots':
          if (newFilters.timeSlots.includes(value)) {
            newFilters.timeSlots = newFilters.timeSlots.filter(t => t !== value);
          } else {
            newFilters.timeSlots = [...newFilters.timeSlots, value];
          }
          break;
        case 'dateRange':
          newFilters.dateRange = value;
          break;
      }
      console.log(`Filter changed - ${filterType}:`, value, 'New filters:', newFilters);
      return newFilters;
    });
  };

  // Filter events based on active filters
  const filteredEvents = events.filter((event: Event) => {
    // Free events filter
    if (activeFilters.freeOnly && event.cost.type !== 'free') {
      return false;
    }
    
    // Search query filter (with null checks)
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const titleMatch = event.title?.toLowerCase().includes(query) || false;
      const venueMatch = event.venue?.toLowerCase().includes(query) || false;
      const organizerMatch = event.organizer?.toLowerCase().includes(query) || false;
      
      if (!titleMatch && !venueMatch && !organizerMatch) {
        return false;
      }
    }
    
    // Region filter (simplified - based on venue, with null checks)
    if (activeFilters.regions.length > 0) {
      if (!event.venue) {
        // If no venue info, only show if "Other" is selected
        if (!activeFilters.regions.includes('Other')) {
          return false;
        }
      } else {
        const venueLower = event.venue.toLowerCase();
        const eventRegion = venueLower.includes('marina bay') ? 'Marina Bay' :
                           venueLower.includes('orchard') ? 'Orchard' :
                           venueLower.includes('raffles') ? 'CBD' : 'Other';
        if (!activeFilters.regions.includes(eventRegion)) {
          return false;
        }
      }
    }
    

    // Time Slots filter
    if (activeFilters.timeSlots.length > 0) {
      if (!event.startTime) {
        return false;
      }
      
      // Extract hour from startTime (format like "7:00 PM", "10:00 AM", etc.)
      const timeStr = event.startTime.toLowerCase().replace(/\s+/g, '');
      let hour = 0;
      
      if (timeStr.includes('pm') || timeStr.includes('am')) {
        // 12-hour format
        const match = timeStr.match(/(\d+)(?::(\d+))?\s*(am|pm)/);
        if (match) {
          hour = parseInt(match[1]);
          if (match[3] === 'pm' && hour !== 12) hour += 12;
          if (match[3] === 'am' && hour === 12) hour = 0;
        }
      } else {
        // 24-hour format
        const match = timeStr.match(/(\d+)(?::(\d+))?/);
        if (match) {
          hour = parseInt(match[1]);
        }
      }
      
      // Check if hour falls in selected time slots
      const timeSlotMatches = activeFilters.timeSlots.some(slot => {
        if (slot.includes('Morning') && hour >= 6 && hour < 12) return true;
        if (slot.includes('Afternoon') && hour >= 12 && hour < 18) return true;
        if (slot.includes('Evening') && hour >= 18 && hour < 24) return true;
        if (slot.includes('Late Night') && (hour >= 0 && hour < 6)) return true;
        return false;
      });
      
      if (!timeSlotMatches) {
        return false;
      }
    }

    // Date Range filter
    if (activeFilters.dateRange) {
      if (!event.date) {
        return false;
      }
      
      // Convert event date format ("29th September", "30th September", etc.) to proper date
      // Token2049 is September 18-19, 2024, but side events run Sept 29 - Oct 3, 2024
      const eventDateStr = event.date.toLowerCase();
      let eventDate: Date | null = null;
      
      if (eventDateStr.includes('29') && eventDateStr.includes('september')) {
        eventDate = new Date('2024-09-29');
      } else if (eventDateStr.includes('30') && eventDateStr.includes('september')) {
        eventDate = new Date('2024-09-30');
      } else if (eventDateStr.includes('1st') && eventDateStr.includes('october')) {
        eventDate = new Date('2024-10-01');
      } else if (eventDateStr.includes('2nd') && eventDateStr.includes('october')) {
        eventDate = new Date('2024-10-02');
      } else if (eventDateStr.includes('3rd') && eventDateStr.includes('october')) {
        eventDate = new Date('2024-10-03');
      } else if (eventDateStr.includes('4th') && eventDateStr.includes('october')) {
        eventDate = new Date('2024-10-04');
      } else if (eventDateStr.includes('5th') && eventDateStr.includes('october')) {
        eventDate = new Date('2024-10-05');
      } else if (eventDateStr.includes('18') && eventDateStr.includes('september')) {
        eventDate = new Date('2024-09-18');
      } else if (eventDateStr.includes('19') && eventDateStr.includes('september')) {
        eventDate = new Date('2024-09-19');
      }
      
      if (!eventDate) {
        return false; // Can't parse date, exclude from filter
      }
      
      // Convert filter date strings to proper Date objects using same logic as event dates
      const convertFilterDate = (dateStr: string) => {
        const lowerDateStr = dateStr.toLowerCase();
        if (lowerDateStr.includes('29') && lowerDateStr.includes('september')) return new Date('2024-09-29');
        if (lowerDateStr.includes('30') && lowerDateStr.includes('september')) return new Date('2024-09-30');
        if (lowerDateStr.includes('1st') && lowerDateStr.includes('october')) return new Date('2024-10-01');
        if (lowerDateStr.includes('2nd') && lowerDateStr.includes('october')) return new Date('2024-10-02');
        if (lowerDateStr.includes('3rd') && lowerDateStr.includes('october')) return new Date('2024-10-03');
        if (lowerDateStr.includes('4th') && lowerDateStr.includes('october')) return new Date('2024-10-04');
        if (lowerDateStr.includes('5th') && lowerDateStr.includes('october')) return new Date('2024-10-05');
        if (lowerDateStr.includes('18') && lowerDateStr.includes('september')) return new Date('2024-09-18');
        if (lowerDateStr.includes('19') && lowerDateStr.includes('september')) return new Date('2024-09-19');
        return null;
      };
      
      const startDate = convertFilterDate(activeFilters.dateRange.start);
      const endDate = convertFilterDate(activeFilters.dateRange.end);
      
      if (!startDate || !endDate) {
        return false; // Can't parse filter dates
      }
      
      if (eventDate < startDate || eventDate > endDate) {
        return false;
      }
    }

    // Price Ranges filter
    if (activeFilters.priceRanges.length > 0) {
      const eventCost = event.cost;
      
      // Check if any selected price range matches the event
      const priceMatches = activeFilters.priceRanges.some(range => {
        if (range === 'Free' && eventCost.type === 'free') {
          return true;
        }
        
        if (eventCost.type === 'paid' && eventCost.price) {
          const priceStr = eventCost.price.toLowerCase().replace(/[^0-9.\-]/g, ''); // Extract numbers
          const priceNum = parseFloat(priceStr.split('-')[0]); // Get first price if range
          
          if (range === 'Under $50' && priceNum < 50) return true;
          if (range === '$50-200' && priceNum >= 50 && priceNum <= 200) return true;
          if (range === '$200-500' && priceNum >= 200 && priceNum <= 500) return true;
          if (range === '$500+' && priceNum >= 500) return true;
        }
        
        return false;
      });
      
      if (!priceMatches) {
        return false;
      }
    }
    
    return true;
  });

  // Sort events chronologically by date, starting from 29th September
  const sortedEvents = filteredEvents.sort((a: Event, b: Event) => {
    const convertEventDateToNumber = (dateStr: string) => {
      const lowerDateStr = dateStr.toLowerCase();
      if (lowerDateStr.includes('29') && lowerDateStr.includes('september')) return new Date('2024-09-29').getTime();
      if (lowerDateStr.includes('30') && lowerDateStr.includes('september')) return new Date('2024-09-30').getTime();
      if (lowerDateStr.includes('1st') && lowerDateStr.includes('october')) return new Date('2024-10-01').getTime();
      if (lowerDateStr.includes('2nd') && lowerDateStr.includes('october')) return new Date('2024-10-02').getTime();
      if (lowerDateStr.includes('3rd') && lowerDateStr.includes('october')) return new Date('2024-10-03').getTime();
      if (lowerDateStr.includes('4th') && lowerDateStr.includes('october')) return new Date('2024-10-04').getTime();
      if (lowerDateStr.includes('5th') && lowerDateStr.includes('october')) return new Date('2024-10-05').getTime();
      if (lowerDateStr.includes('18') && lowerDateStr.includes('september')) return new Date('2024-09-18').getTime();
      if (lowerDateStr.includes('19') && lowerDateStr.includes('september')) return new Date('2024-09-19').getTime();
      return new Date('2024-12-31').getTime(); // Put unknown dates at the end
    };
    
    return convertEventDateToNumber(a.date) - convertEventDateToNumber(b.date);
  });

  const renderViewModeButton = (mode: ViewMode, icon: React.ReactNode, label: string) => (
    <Button
      key={mode}
      variant={viewMode === mode ? 'default' : 'outline'}
      size="sm"
      onClick={() => setViewMode(mode)}
      className="flex items-center gap-2"
      data-testid={`button-view-${mode}`}
    >
      {icon}
      <span className="hidden md:inline">{label}</span>
    </Button>
  );

  const renderEvents = () => {
    switch (viewMode) {
      case 'grid':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="events-grid">
            {sortedEvents.slice(0, displayCount).map((event: Event) => (
              <EventCard
                key={event.id}
                {...event}
                onShare={handleShareEvent}
                onRegister={handleRegisterEvent}
              />
            ))}
          </div>
        );
      case 'map':
        return (
          <div data-testid="events-map">
            <LeafletMapView 
              events={sortedEvents}
              onEventSelect={(event) => {
                console.log('Event selected from map:', event.title);
              }}
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header 
        onMenuClick={() => setShowFilters(!showFilters)}
        onSearchClick={() => console.log('Search clicked')}
        onFilterClick={() => setShowFilters(!showFilters)}
      />

      {/* Hero Section */}
      <HeroSection onViewMap={() => {
        setViewMode('map');
        // Scroll to events section
        setTimeout(() => {
          const eventsSection = document.querySelector('[data-testid="events-map"]');
          if (eventsSection) {
            eventsSection.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }} />

      {/* Main Content */}
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="flex gap-6">
          {/* Sidebar Filters - Desktop */}
          <div className={`hidden lg:block w-80 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="sticky top-24">
              <FilterSidebar onFilterChange={handleFilterChange} activeFilters={activeFilters} />
            </div>
          </div>

          {/* Mobile Filter Overlay */}
          {showFilters && (
            <div 
              className="lg:hidden fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  setShowFilters(false);
                }
              }}
              data-testid="mobile-filter-overlay"
            >
              <div className="fixed inset-y-0 left-0 w-80 max-w-[80vw] bg-background border-r border-border overflow-y-auto shadow-xl">
                <FilterSidebar 
                  onClose={() => setShowFilters(false)} 
                  onFilterChange={handleFilterChange} 
                  activeFilters={activeFilters}
                />
              </div>
            </div>
          )}

          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            {/* Search and View Controls */}
            <div className="mb-6 space-y-4">
              {/* Search Bar */}
              <div className="max-w-2xl">
                <SearchBar onSearch={handleSearch} />
              </div>

              {/* View Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden"
                    data-testid="button-toggle-filters"
                  >
                    <SlidersHorizontal className="h-4 w-4 mr-2" />
                    Filters
                  </Button>
                </div>

                <div className="flex items-center gap-2">
                  {renderViewModeButton('grid', <Grid3X3 className="h-4 w-4" />, 'Grid')}
                  {renderViewModeButton('map', <MapPin className="h-4 w-4" />, 'Map')}
                </div>
              </div>

              {/* Results Info */}
              {viewMode !== 'map' && (
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span data-testid="text-results-count">
                    Showing {Math.min(displayCount, sortedEvents.length)} of {sortedEvents.length} events
                  </span>
                </div>
              )}
            </div>

            {/* Events Display */}
            <div className="mb-8">
              {renderEvents()}
            </div>

            {/* Load More */}
            {viewMode === 'grid' && displayCount < sortedEvents.length ? (
              <div className="text-center">
                <Button 
                  variant="outline" 
                  size="lg" 
                  onClick={() => setDisplayCount(prev => prev + 10)}
                  data-testid="button-load-more"
                >
                  Load More Events ({filteredEvents.length - displayCount} remaining)
                </Button>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <TeamSection />

      {/* Footer */}
      <footer className="bg-card border-t border-border py-6 mt-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <img 
                  src={moicLogo} 
                  alt="MOIC Digital" 
                  className="h-6 w-auto"
                  data-testid="img-moic-logo"
                />
              </div>
              <p className="text-sm text-muted-foreground italic mb-3">
                Strategy and marketing that create<br className="sm:hidden" /> unstoppable waves
              </p>
              
              {/* Social Media Links */}
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-md bg-muted/40 hover:bg-muted/60"
                  onClick={() => window.open("https://x.com/moic_digital", "_blank")}
                  data-testid="button-moic-x"
                >
                  <X className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-md bg-muted/40 hover:bg-muted/60"
                  onClick={() => window.open("https://www.linkedin.com/company/moic-digital/", "_blank")}
                  data-testid="button-moic-linkedin"
                >
                  <Linkedin className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-md bg-muted/40 hover:bg-muted/60"
                  onClick={() => window.open("https://www.instagram.com/moicdigital/", "_blank")}
                  data-testid="button-moic-instagram"
                >
                  <Instagram className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => window.open("https://www.moicdigital.com/", "_blank")}
                data-testid="button-moic-website"
              >
                Visit Our Website
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => window.open("https://cal.com/carolina-moic/moic-site?month=2025-10", "_blank")}
                data-testid="button-book-meeting"
              >
                Book a Meeting
              </Button>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="mt-4 pt-4 border-t border-border/50 text-center">
            <p className="text-xs text-muted-foreground">
              © 2025 MOIC Digital. Token2049 Singapore side events dashboard.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}