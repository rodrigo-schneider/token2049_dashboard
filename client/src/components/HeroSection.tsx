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
    <section className="relative min-h-[420px] md:min-h-[500px] py-8 md:py-16 overflow-hidden">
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
      <div className="relative h-full flex items-start justify-center z-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl text-center md:text-left">
            {/* Badge */}
            <Badge className="mb-2 md:mb-4 bg-primary/30 text-white border-primary/50 inline-block" data-testid="badge-event-status">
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
            <p className="text-sm md:text-xl text-white/90 mb-3 md:mb-6 max-w-2xl drop-shadow-md">
              Discover and navigate {totalEvents}+ exclusive crypto and Web3 events happening alongside 
              Token2049 Singapore. Advanced filtering, real-time updates, and interactive maps.
            </p>
            
            
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4 md:mb-6 max-w-sm sm:max-w-lg mx-auto md:mx-0">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 sm:p-3 border border-white/20 w-full max-w-[200px] mx-auto sm:mx-0 h-[60px] sm:h-[70px]">
                <div className="flex items-center justify-center md:justify-start gap-1 sm:gap-2 text-white h-full">
                  <Calendar className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 flex-shrink-0" />
                  <div className="text-center md:text-left">
                    <p className="text-base sm:text-lg md:text-2xl font-bold" data-testid="text-total-events">{totalEvents}+</p>
                    <p className="text-[10px] sm:text-xs md:text-sm opacity-80">Events</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 sm:p-3 border border-white/20 w-full max-w-[200px] mx-auto sm:mx-0 h-[60px] sm:h-[70px]">
                <div className="flex items-center justify-center md:justify-start gap-1 sm:gap-2 text-white h-full">
                  <MapPin className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 flex-shrink-0" />
                  <div className="text-center md:text-left">
                    <p className="text-base sm:text-lg md:text-2xl font-bold" data-testid="text-venue-count">{totalVenues}+</p>
                    <p className="text-[10px] sm:text-xs md:text-sm opacity-80">Venues</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 sm:p-3 border border-white/20 w-full max-w-[200px] mx-auto sm:mx-0 h-[60px] sm:h-[70px]">
                <div className="flex items-center justify-center md:justify-start gap-1 sm:gap-2 text-white h-full">
                  <Users className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 flex-shrink-0" />
                  <div className="text-center md:text-left">
                    <p className="text-base sm:text-lg md:text-2xl font-bold" data-testid="text-free-events">{freeEvents}+</p>
                    <p className="text-[10px] sm:text-xs md:text-sm opacity-80">Free Events</p>
                  </div>
                </div>
              </div>
              
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-2 md:gap-3 justify-center md:justify-start">
              <Button 
                size="default" 
                className="bg-primary hover:bg-primary/80 text-white h-10 md:h-11"
                onClick={onViewMap}
                data-testid="button-view-maps"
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