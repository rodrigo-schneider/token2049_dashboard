import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, Clock } from "lucide-react";
import heroImage from "@assets/generated_images/Singapore_skyline_hero_background_eaf99e5f.png";
import { completeEventsData } from '@/data/completeEventsData';

interface HeroSectionProps {
  onViewMap?: () => void;
}

export default function HeroSection({ onViewMap }: HeroSectionProps) {
  // Calculate real statistics from data
  const totalEvents = completeEventsData.length;
  const freeEvents = completeEventsData.filter(event => event.cost.type === 'free').length;
  
  // Calculate additional statistics
  const totalVenues = new Set(completeEventsData.map(event => event.venue)).size;

  return (
    <section className="relative h-[300px] md:h-[500px] overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center'
        }}
        data-testid="img-hero-background"
      />
      
      {/* Gradient Overlay - Dark overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/80" />
      
      {/* Content */}
      <div className="relative h-full flex items-center justify-center z-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl text-center md:text-left">
            {/* Badge */}
            <Badge className="mb-4 bg-primary/30 text-white border-primary/50" data-testid="badge-event-status">
              Live Event Dashboard
            </Badge>
            
            {/* Title */}
            <h1 className="font-display font-bold text-2xl md:text-6xl text-white mb-2 md:mb-4 drop-shadow-lg">
              TOKEN2049
              <span className="block text-lg md:text-4xl font-medium text-white/95">
                Singapore Side Events
              </span>
            </h1>
            
            {/* Description */}
            <p className="text-sm md:text-xl text-white/90 mb-4 md:mb-6 max-w-2xl drop-shadow-md">
              Discover and navigate {totalEvents}+ exclusive crypto and Web3 events happening alongside 
              Token2049 Singapore. Advanced filtering, real-time updates, and interactive maps.
            </p>
            
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 mb-4 md:mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 md:p-4 border border-white/20">
                <div className="flex items-center gap-1 md:gap-2 text-white">
                  <Calendar className="h-4 w-4 md:h-5 md:w-5" />
                  <div>
                    <p className="text-lg md:text-2xl font-bold" data-testid="text-total-events">{totalEvents}+</p>
                    <p className="text-xs md:text-sm opacity-80">Events</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 md:p-4 border border-white/20">
                <div className="flex items-center gap-1 md:gap-2 text-white">
                  <MapPin className="h-4 w-4 md:h-5 md:w-5" />
                  <div>
                    <p className="text-lg md:text-2xl font-bold" data-testid="text-venue-count">{totalVenues}+</p>
                    <p className="text-xs md:text-sm opacity-80">Venues</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 md:p-4 border border-white/20 col-span-2 md:col-span-1 md:mx-0 mx-auto max-w-xs">
                <div className="flex items-center gap-1 md:gap-2 text-white">
                  <Users className="h-4 w-4 md:h-5 md:w-5" />
                  <div>
                    <p className="text-lg md:text-2xl font-bold" data-testid="text-free-events">{freeEvents}+</p>
                    <p className="text-xs md:text-sm opacity-80">Free Events</p>
                  </div>
                </div>
              </div>
              
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
                onClick={onViewMap}
                data-testid="button-view-interactive-maps"
              >
                View Interactive Maps
              </Button>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}