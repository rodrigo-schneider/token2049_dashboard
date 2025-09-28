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
  
  // todo: remove mock functionality - countdown should be dynamic
  const timeUntilEvent = {
    days: 2,
    hours: 14,
    minutes: 23
  };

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
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl">
              Discover and navigate {totalEvents}+ exclusive crypto and Web3 events happening alongside 
              Token2049 Singapore. Advanced filtering, real-time updates, and interactive maps.
            </p>
            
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
                    <p className="text-2xl font-bold" data-testid="text-venue-count">50+</p>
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
                    <p className="text-2xl font-bold" data-testid="text-countdown">
                      {timeUntilEvent.days}d {timeUntilEvent.hours}h
                    </p>
                    <p className="text-sm opacity-80">Until Event</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                data-testid="button-explore-events"
              >
                Explore Events
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-background/20 backdrop-blur-sm border-border/30 text-foreground hover:bg-background/30"
                onClick={onViewMap}
                data-testid="button-view-map"
              >
                View Interactive Map
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}