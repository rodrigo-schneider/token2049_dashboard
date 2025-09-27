import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Users, Clock, ExternalLink } from "lucide-react";

import { type Event } from "../data/realEvents";

interface GoogleMapsViewProps {
  events: Event[];
  onEventSelect?: (event: Event) => void;
  className?: string;
}

// Simple map component without external dependencies
// Shows events plotted on a Singapore map with clustering
export default function GoogleMapsView({ events, onEventSelect, className = "" }: GoogleMapsViewProps) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedArea, setSelectedArea] = useState(null);

  // Singapore bounds and center
  const singaporeBounds = {
    center: { lat: 1.3521, lng: 103.8198 },
    zoom: 11
  };

  // Group events by area for clustering
  const eventsByArea = events.reduce((acc, event) => {
    const area = event.area || 'Other';
    if (!acc[area]) {
      acc[area] = [];
    }
    acc[area].push(event);
    return acc;
  }, {});

  // Area positions on Singapore map (approximate)
  const areaPositions = {
    "Marina Bay": { lat: 1.2838, lng: 103.8607, x: 60, y: 45 },
    "City Hall": { lat: 1.2943, lng: 103.8552, x: 55, y: 40 },
    "Clarke Quay": { lat: 1.2885, lng: 103.8467, x: 45, y: 42 },
    "Raffles Place": { lat: 1.2846, lng: 103.8513, x: 50, y: 46 },
    "Sentosa": { lat: 1.2564, lng: 103.8203, x: 30, y: 65 },
    "Bras Basah": { lat: 1.2953, lng: 103.8501, x: 52, y: 38 },
    "Bay South": { lat: 1.2815, lng: 103.8640, x: 65, y: 48 },
    "Orchard": { lat: 1.3048, lng: 103.8318, x: 40, y: 30 },
    "Other": { lat: 1.3521, lng: 103.8198, x: 50, y: 50 }
  };

  const handleAreaClick = (area) => {
    setSelectedArea(area === selectedArea ? null : area);
    setSelectedEvent(null);
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
    if (onEventSelect) {
      onEventSelect(event);
    }
  };

  return (
    <div className={`relative w-full ${className}`}>
      {/* Map Container */}
      <div className="relative w-full h-96 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg border-2 border-border overflow-hidden">
        {/* Singapore Map Overlay */}
        <div className="absolute inset-0 opacity-20">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Singapore island outline (simplified) */}
            <path
              d="M15,30 Q20,25 30,25 Q40,20 50,22 Q65,20 80,25 Q85,30 85,35 Q88,45 85,55 Q80,65 75,70 Q60,75 45,75 Q35,78 25,75 Q15,70 10,60 Q8,50 10,40 Q12,35 15,30 Z"
              fill="rgba(34,197,94,0.3)"
              stroke="rgba(34,197,94,0.6)"
              strokeWidth="0.5"
            />
          </svg>
        </div>

        {/* Event Clusters */}
        {Object.entries(eventsByArea).map(([area, areaEvents]) => {
          const position = areaPositions[area] || areaPositions["Other"];
          const isSelected = selectedArea === area;
          
          return (
            <div
              key={area}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 ${
                isSelected ? 'scale-125 z-20' : 'hover:scale-110 z-10'
              }`}
              style={{ left: `${position.x}%`, top: `${position.y}%` }}
              onClick={() => handleAreaClick(area)}
            >
              <div className={`relative flex items-center justify-center w-12 h-12 rounded-full shadow-lg transition-all duration-200 ${
                isSelected 
                  ? 'bg-primary text-primary-foreground ring-4 ring-primary/30' 
                  : 'bg-background border-2 border-primary/60 text-primary hover:bg-primary hover:text-primary-foreground'
              }`}>
                <MapPin className="w-6 h-6" />
                <Badge 
                  variant={isSelected ? "secondary" : "default"}
                  className="absolute -top-2 -right-2 text-xs min-w-6 h-6 flex items-center justify-center"
                >
                  {areaEvents.length}
                </Badge>
              </div>
              
              {/* Area Label */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1">
                <span className="text-xs font-medium bg-background/80 px-2 py-1 rounded border backdrop-blur-sm">
                  {area}
                </span>
              </div>
            </div>
          );
        })}

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 border">
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="w-4 h-4 text-primary" />
            <span>Event Locations</span>
            <Badge variant="outline" className="text-xs">
              {events.length} Total
            </Badge>
          </div>
        </div>
      </div>

      {/* Event List for Selected Area */}
      {selectedArea && eventsByArea[selectedArea] && (
        <Card className="mt-4">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Events in {selectedArea}
              <Badge variant="secondary">{eventsByArea[selectedArea].length}</Badge>
            </h3>
            
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {eventsByArea[selectedArea].map((event) => (
                <div
                  key={event.id}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedEvent?.id === event.id
                      ? 'bg-primary/10 border-primary/30'
                      : 'bg-card hover:bg-muted/50'
                  }`}
                  onClick={() => handleEventClick(event)}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm line-clamp-2 mb-1">
                        {event.title}
                      </h4>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {event.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {event.attendees}
                        </span>
                      </div>
                      <div className="mt-1">
                        <Badge 
                          variant={event.cost?.type === 'free' ? 'secondary' : 'outline'}
                          className="text-xs"
                        >
                          {event.cost?.type === 'free' ? 'Free' : 
                           event.cost?.type === 'invitation-only' ? 'Invitation Only' :
                           event.cost?.price || 'Paid'}
                        </Badge>
                      </div>
                    </div>
                    
                    <Button
                      size="sm"
                      variant="ghost"
                      className="p-1 h-auto shrink-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(event.registrationUrl, '_blank');
                      }}
                      data-testid={`button-register-${event.id}`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Stats */}
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-3 text-center">
            <div className="text-2xl font-bold text-primary">{events.length}</div>
            <div className="text-sm text-muted-foreground">Total Events</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 text-center">
            <div className="text-2xl font-bold text-green-600">
              {events.filter(e => e.cost?.type === 'free').length}
            </div>
            <div className="text-sm text-muted-foreground">Free Events</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 text-center">
            <div className="text-2xl font-bold text-orange-600">
              {Object.keys(eventsByArea).length}
            </div>
            <div className="text-sm text-muted-foreground">Locations</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {events.reduce((sum, e) => sum + (e.attendees || 0), 0).toLocaleString()}
            </div>
            <div className="text-sm text-muted-foreground">Total Capacity</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}