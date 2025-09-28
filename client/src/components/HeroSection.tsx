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
    <section className="relative h-[400px] md:h-[500px] overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url(${heroImage})`,
        }}
        data-testid="img-hero-background"
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-background/40" />
      
      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            {/* Badge */}
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30" data-testid="badge-event-status">
              Live Event Dashboard
            </Badge>
            
            {/* Title */}
            <h1 className="font-display font-bold text-4xl md:text-6xl text-primary-foreground mb-4">
              TOKEN2049
              <span className="block text-2xl md:text-4xl font-medium text-primary-foreground/90">
                Singapore Side Events
              </span>
            </h1>
            
            {/* Description */}
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-6 max-w-2xl">
              Discover and navigate {totalEvents}+ exclusive crypto and Web3 events happening alongside 
              Token2049 Singapore. Advanced filtering, real-time updates, and interactive maps.
            </p>
            
            {/* Official Token2049 Link */}
            <div className="mb-8 p-4 bg-primary/10 backdrop-blur-sm rounded-lg border border-primary/20">
              <div className="flex items-center gap-3">
                <div className="text-primary-foreground">
                  <p className="font-semibold">Official Token2049 Singapore</p>
                  <a 
                    href="https://www.asia.token2049.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-primary-foreground/80 hover:text-primary-foreground underline transition-colors"
                    data-testid="link-token2049-hero"
                  >
                    www.asia.token2049.com →
                  </a>
                </div>
              </div>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-card/20 backdrop-blur-sm rounded-lg p-4 border border-border/20">
                <div className="flex items-center gap-2 text-primary-foreground">
                  <Calendar className="h-5 w-5" />
                  <div>
                    <p className="text-2xl font-bold" data-testid="text-event-count">{totalEvents}+</p>
                    <p className="text-sm opacity-80">Events</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card/20 backdrop-blur-sm rounded-lg p-4 border border-border/20">
                <div className="flex items-center gap-2 text-primary-foreground">
                  <MapPin className="h-5 w-5" />
                  <div>
                    <p className="text-2xl font-bold" data-testid="text-venue-count">{totalVenues}+</p>
                    <p className="text-sm opacity-80">Venues</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card/20 backdrop-blur-sm rounded-lg p-4 border border-border/20">
                <div className="flex items-center gap-2 text-primary-foreground">
                  <Users className="h-5 w-5" />
                  <div>
                    <p className="text-2xl font-bold" data-testid="text-free-events">{freeEvents}+</p>
                    <p className="text-sm opacity-80">Free Events</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card/20 backdrop-blur-sm rounded-lg p-4 border border-border/20">
                <div className="flex items-center gap-2 text-primary-foreground">
                  <Clock className="h-5 w-5" />
                  <div>
                    <p className="text-base font-bold" data-testid="text-event-dates">
                      29 SET - 05 OUT
                    </p>
                    <p className="text-sm opacity-80">Event Period</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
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