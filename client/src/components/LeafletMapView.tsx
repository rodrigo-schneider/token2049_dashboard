import { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Clock, ExternalLink } from "lucide-react";
import { Event } from "@/data/completeEventsData";
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface LeafletMapViewProps {
  events: Event[];
  selectedEvent?: Event | null;
  onEventSelect?: (event: Event) => void;
}

// Custom icon for different event types
const createCustomIcon = (cost: Event['cost']) => {
  const color = cost.type === 'free' ? '#22c55e' : 
                cost.type === 'invitation-only' ? '#8b5cf6' :
                cost.type === 'paid' ? '#3b82f6' : '#6b7280';
  
  return L.divIcon({
    className: '',
    html: `
      <div style="
        background-color: ${color};
        width: 12px;
        height: 12px;
        border-radius: 50%;
        border: 2px solid white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
      "></div>
    `,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });
};

// Component to fit bounds after markers are loaded
function FitBounds({ events }: { events: Event[] }) {
  const map = useMap();
  
  useEffect(() => {
    if (events.length > 0) {
      const group = new L.FeatureGroup(
        events.map(event => 
          L.marker([event.coordinates.lat, event.coordinates.lng])
        )
      );
      map.fitBounds(group.getBounds(), { padding: [20, 20] });
    }
  }, [map, events]);
  
  return null;
}

export default function LeafletMapView({ 
  events, 
  selectedEvent, 
  onEventSelect 
}: LeafletMapViewProps) {
  // Group events by coordinates to handle overlapping venues
  const eventGroups = useMemo(() => {
    const groups = new Map<string, Event[]>();
    
    events.forEach(event => {
      const key = `${event.coordinates.lat},${event.coordinates.lng}`;
      if (!groups.has(key)) {
        groups.set(key, []);
      }
      groups.get(key)!.push(event);
    });
    
    return Array.from(groups.entries()).map(([coords, events]) => {
      const [lat, lng] = coords.split(',').map(Number);
      return { lat, lng, events };
    });
  }, [events]);

  const getCostBadge = (cost: Event['cost']) => {
    switch (cost.type) {
      case 'free':
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">Free</Badge>;
      case 'invitation-only':
        return <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30 text-xs">Invite Only</Badge>;
      case 'paid':
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">{cost.price || 'Paid'}</Badge>;
      case 'unknown':
        return <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/30 text-xs">Price unavailable</Badge>;
      default:
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">Paid</Badge>;
    }
  };

  // Singapore center coordinates
  const singaporeCenter: [number, number] = [1.3521, 103.8198];

  return (
    <div className="relative h-96 rounded-lg overflow-hidden border">
      <MapContainer 
        center={singaporeCenter} 
        zoom={12} 
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <FitBounds events={events} />
        
        {eventGroups.map(({ lat, lng, events: groupEvents }, index) => (
          <Marker
            key={index}
            position={[lat, lng]}
            icon={createCustomIcon(groupEvents[0].cost)}
          >
            <Popup 
              maxWidth={300} 
              className="custom-popup"
            >
              <div className="space-y-3 p-1">
                {groupEvents.length > 1 && (
                  <div className="text-sm font-medium text-center mb-2">
                    {groupEvents.length} events at this location
                  </div>
                )}
                
                {groupEvents.slice(0, 3).map((event) => (
                  <Card key={event.id} className="border-0 shadow-none">
                    <CardContent className="p-3 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-sm line-clamp-2">
                          {event.title}
                        </h4>
                        {getCostBadge(event.cost)}
                      </div>
                      
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{event.startTime} - {event.endTime}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span className="line-clamp-1">{event.venue}</span>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 pt-1">
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-xs h-6 px-2"
                          onClick={() => onEventSelect?.(event)}
                        >
                          View Details
                        </Button>
                        {event.registrationUrl && (
                          <Button
                            size="sm"
                            variant="default"
                            className="text-xs h-6 px-2"
                            onClick={() => window.open(event.registrationUrl, '_blank')}
                          >
                            <ExternalLink className="w-3 h-3 mr-1" />
                            Register
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
                
                {groupEvents.length > 3 && (
                  <div className="text-xs text-center text-muted-foreground">
                    +{groupEvents.length - 3} more events
                  </div>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Stats overlay */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/95 backdrop-blur-sm rounded-lg p-3 border shadow-sm z-[1000]">
        <div className="flex items-center gap-4 text-sm">
          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4 text-red-500" />
            <span className="font-medium">{events.filter(e => e.coordinates).length}</span>
            <span className="text-muted-foreground">Located</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            <span className="font-medium">{events.filter(e => e.cost.type === 'free').length}</span>
            <span className="text-muted-foreground">Free Events</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
            <span className="font-medium">{events.filter(e => e.cost.type === 'invitation-only').length}</span>
            <span className="text-muted-foreground">Invite Only</span>
          </span>
        </div>
      </div>
    </div>
  );
}