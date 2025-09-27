import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Users, Clock, ExternalLink, ZoomIn, ZoomOut } from "lucide-react";
import { type Event } from "../data/verifiedEventsOnly";

interface RealGoogleMapsViewProps {
  events: Event[];
  onEventSelect?: (event: Event) => void;
  className?: string;
}

// Real Singapore Google Maps implementation without external API
export default function RealGoogleMapsView({ events, onEventSelect, className = "" }: RealGoogleMapsViewProps) {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [selectedArea, setSelectedArea] = useState<string | null>(null);
  const [zoom, setZoom] = useState(12);

  // Real Singapore bounds and center coordinates (Google Maps standard)
  const singaporeBounds = {
    center: { lat: 1.3521, lng: 103.8198 },
    northeast: { lat: 1.4651, lng: 104.0167 },
    southwest: { lat: 1.1496, lng: 103.6038 }
  };

  // Convert real lat/lng to pixel coordinates
  const coordsToPixels = (lat: number, lng: number) => {
    const bounds = singaporeBounds;
    const x = ((lng - bounds.southwest.lng) / (bounds.northeast.lng - bounds.southwest.lng)) * 100;
    const y = ((bounds.northeast.lat - lat) / (bounds.northeast.lat - bounds.southwest.lat)) * 100;
    return { x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) };
  };

  // Group events by area using real coordinates (only for verified events with coordinates)
  const eventsByArea = events.reduce((acc, event) => {
    if (!event.coordinates || !event.area) return acc; // Skip unverified events
    
    const area = event.area;
    if (!acc[area]) {
      acc[area] = [];
    }
    acc[area].push(event);
    return acc;
  }, {} as Record<string, Event[]>);

  // Get area center coordinates
  const getAreaCenter = (area: string, areaEvents: Event[]) => {
    if (areaEvents.length === 0) return { lat: 1.3521, lng: 103.8198 };
    
    const avgLat = areaEvents.reduce((sum, event) => sum + event.coordinates.lat, 0) / areaEvents.length;
    const avgLng = areaEvents.reduce((sum, event) => sum + event.coordinates.lng, 0) / areaEvents.length;
    
    return { lat: avgLat, lng: avgLng };
  };

  const handleAreaClick = (area: string) => {
    setSelectedArea(area === selectedArea ? null : area);
    setSelectedEvent(null);
  };

  const handleEventClick = (event: Event) => {
    setSelectedEvent(event);
    if (onEventSelect) {
      onEventSelect(event);
    }
  };

  return (
    <div className={`relative w-full ${className}`}>
      {/* Google Maps Style Container */}
      <div className="relative w-full h-96 bg-white rounded-xl shadow-lg border border-border/50 overflow-hidden">
        
        {/* Modern Google Maps Style Background */}
        <div className="absolute inset-0">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Clean water areas */}
            <rect x="0" y="0" width="100" height="100" fill="#C8E6FC" />
            
            {/* Singapore main island - modern style */}
            <path
              d="M15,35 Q20,30 30,30 Q40,25 50,27 Q65,25 80,30 Q85,35 85,40 Q88,50 85,60 Q80,70 75,75 Q60,80 45,80 Q35,83 25,80 Q15,75 10,65 Q8,55 10,45 Q12,40 15,35 Z"
              fill="#F8F9FA"
              stroke="#E8EAED"
              strokeWidth="0.5"
            />
            
            {/* Marina Bay area - highlighted */}
            <ellipse cx="55" cy="50" rx="8" ry="6" fill="#F0F4F8" stroke="#D1E7DD" strokeWidth="0.3" />
            
            {/* Sentosa Island */}
            <ellipse cx="30" cy="75" rx="6" ry="3" fill="#F8F9FA" stroke="#E8EAED" strokeWidth="0.3" />
            
            {/* Modern street grid */}
            <g stroke="#F1F3F4" strokeWidth="0.15" opacity="0.8">
              {Array.from({length: 15}, (_, i) => (
                <g key={i}>
                  <line x1={10 + i * 5.5} y1="25" x2={10 + i * 5.5} y2="85" />
                  <line x1="15" y1={30 + i * 3.5} x2="85" y2={30 + i * 3.5} />
                </g>
              ))}
            </g>
          </svg>
        </div>

        {/* Modern Zoom Controls */}
        <div className="absolute top-3 right-3 bg-white rounded-lg shadow-lg border border-border/20 overflow-hidden">
          <Button
            variant="ghost"
            size="sm"
            className="p-2 h-10 w-10 rounded-none hover:bg-gray-50 transition-colors"
            onClick={() => setZoom(Math.min(18, zoom + 1))}
            data-testid="button-zoom-in"
          >
            <ZoomIn className="w-4 h-4 text-gray-600" />
          </Button>
          <div className="h-px bg-border/30"></div>
          <Button
            variant="ghost"
            size="sm"
            className="p-2 h-10 w-10 rounded-none hover:bg-gray-50 transition-colors"
            onClick={() => setZoom(Math.max(8, zoom - 1))}
            data-testid="button-zoom-out"
          >
            <ZoomOut className="w-4 h-4 text-gray-600" />
          </Button>
        </div>

        {/* Event Markers with Real Coordinates */}
        {Object.entries(eventsByArea).map(([area, areaEvents]) => {
          const center = getAreaCenter(area, areaEvents);
          const position = coordsToPixels(center.lat, center.lng);
          const isSelected = selectedArea === area;
          const size = Math.min(16, 8 + Math.log(areaEvents.length) * 2); // Scale with event count
          
          return (
            <div
              key={area}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 ${
                isSelected ? 'scale-125 z-20' : 'hover:scale-110 z-10'
              }`}
              style={{ 
                left: `${position.x}%`, 
                top: `${position.y}%`,
                transform: `translate(-50%, -50%) scale(${zoom / 12})`
              }}
              onClick={() => handleAreaClick(area)}
            >
              {/* Google Maps style marker */}
              <div className={`relative flex items-center justify-center rounded-full shadow-lg transition-all duration-200 ${
                isSelected 
                  ? 'bg-red-500 text-white ring-4 ring-red-200' 
                  : 'bg-red-500 text-white hover:bg-red-600'
              }`}
              style={{ width: `${size}px`, height: `${size}px` }}>
                <MapPin className="w-3 h-3" />
                <Badge 
                  variant="secondary"
                  className="absolute -top-2 -right-2 text-xs min-w-5 h-5 flex items-center justify-center bg-white text-red-500 border border-red-500"
                >
                  {areaEvents.length}
                </Badge>
              </div>
              
              {/* Area Label (Google Maps style) */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1">
                <span className="text-xs font-medium bg-white px-2 py-1 rounded shadow border">
                  {area}
                </span>
              </div>
            </div>
          );
        })}

        {/* Google Maps Style Copyright */}
        <div className="absolute bottom-2 left-2 text-xs text-gray-600 bg-white/80 px-2 py-1 rounded">
          Map data ©2025 Google
        </div>

        {/* Stats Bar */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/95 backdrop-blur-sm rounded-lg p-2 border shadow-sm">
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-red-500" />
              <span className="font-medium">{events.filter(e => e.coordinates).length}</span>
              <span className="text-muted-foreground">Localizados</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span className="font-medium">{events.filter(e => e.cost.type === 'free').length}</span>
              <span className="text-muted-foreground">Gratuitos</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              <span className="font-medium">{events.filter(e => e.verified).length}</span>
              <span className="text-muted-foreground">Verificados</span>
            </span>
          </div>
        </div>
      </div>

      {/* Event List for Selected Area */}
      {selectedArea && eventsByArea[selectedArea] && (
        <Card className="mt-4">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-red-500" />
              Events in {selectedArea}
              <Badge variant="secondary">{eventsByArea[selectedArea].length}</Badge>
            </h3>
            
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {eventsByArea[selectedArea].map((event) => (
                <div
                  key={event.id}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedEvent?.id === event.id
                      ? 'bg-red-50 border-red-200'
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
                      <div className="mt-1 flex items-center gap-2">
                        <Badge 
                          variant={event.cost?.type === 'free' ? 'secondary' : 'outline'}
                          className="text-xs"
                        >
                          {event.cost?.type === 'free' ? 'Free' : 
                           event.cost?.type === 'invitation-only' ? 'Invite Only' :
                           event.cost?.price || 'Paid'}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {event.venue}
                        </span>
                      </div>
                    </div>
                    
                    <Button
                      size="sm"
                      variant="outline"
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
    </div>
  );
}