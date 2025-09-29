import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Layers, 
  ZoomIn, 
  ZoomOut, 
  Navigation,
  Filter
} from "lucide-react";
import { useState, useMemo } from "react";
import { completeEventsData, type Event } from "@/data/completeEventsData";

interface MapCluster {
  id: string;
  region: string;
  eventCount: number;
  position: { x: number; y: number };
  events: Array<{
    id: string;
    title: string;
    venue: string;
    cost: string;
  }>;
}

interface InteractiveMapProps {
  onEventSelect?: (eventId: string) => void;
  onRegionSelect?: (region: string) => void;
  className?: string;
}

export default function InteractiveMap({ 
  onEventSelect, 
  onRegionSelect, 
  className = "" 
}: InteractiveMapProps) {
  const [selectedCluster, setSelectedCluster] = useState<string | null>(null);
  const [mapView, setMapView] = useState<'overview' | 'detailed'>('overview');

  // Generate map clusters from real event data
  const mapClusters: MapCluster[] = useMemo(() => {
    // Group events by area/region
    const eventsByArea = new Map<string, Event[]>();
    
    completeEventsData.forEach(event => {
      const area = event.area || 'Other';
      if (!eventsByArea.has(area)) {
        eventsByArea.set(area, []);
      }
      eventsByArea.get(area)!.push(event);
    });
    
    // Singapore bounds for coordinate normalization
    const sgBounds = {
      minLat: 1.15, maxLat: 1.48,
      minLng: 103.60, maxLng: 104.05
    };
    
    // Function to convert lat/lng to percentage position
    const latLngToPosition = (lat: number, lng: number) => ({
      x: Math.round(((lng - sgBounds.minLng) / (sgBounds.maxLng - sgBounds.minLng)) * 100),
      y: Math.round(100 - ((lat - sgBounds.minLat) / (sgBounds.maxLat - sgBounds.minLat)) * 100)
    });
    
    return Array.from(eventsByArea.entries()).map(([area, events]) => {
      // Calculate centroid position from actual event coordinates
      const avgLat = events.reduce((sum, event) => sum + event.coordinates.lat, 0) / events.length;
      const avgLng = events.reduce((sum, event) => sum + event.coordinates.lng, 0) / events.length;
      
      return {
        id: area.toLowerCase().replace(/\s+/g, '-'),
        region: area,
        eventCount: events.length,
        position: latLngToPosition(avgLat, avgLng),
        events: events.slice(0, 5).map(event => ({
          id: event.id,
          title: event.title,
          venue: event.venue,
          cost: event.cost.type === 'free' ? 'Free' : 
              event.cost.type === 'paid' && event.cost.price ? event.cost.price :
              event.cost.type === 'invitation-only' ? 'Invite Only' : 'TBD'
        }))
      };
    }).sort((a, b) => b.eventCount - a.eventCount);
  }, []);

  const handleClusterClick = (cluster: MapCluster) => {
    setSelectedCluster(cluster.id);
    onRegionSelect?.(cluster.region);
    console.log(`Selected cluster: ${cluster.region}`);
  };

  const handleEventClick = (eventId: string) => {
    onEventSelect?.(eventId);
    console.log(`Selected event: ${eventId}`);
  };

  const toggleMapView = () => {
    setMapView(mapView === 'overview' ? 'detailed' : 'overview');
    console.log(`Map view changed to: ${mapView === 'overview' ? 'detailed' : 'overview'}`);
  };

  const getClusterSize = (eventCount: number) => {
    if (eventCount > 40) return 'h-8 w-8';
    if (eventCount > 20) return 'h-6 w-6';
    return 'h-4 w-4';
  };

  const getClusterColor = (eventCount: number) => {
    if (eventCount > 40) return 'bg-primary border-primary/50';
    if (eventCount > 20) return 'bg-chart-2 border-chart-2/50';
    return 'bg-chart-3 border-chart-3/50';
  };

  return (
    <Card className={`${className} border-border/50`} data-testid="card-interactive-map">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Singapore Event Map
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleMapView}
              data-testid="button-toggle-map-view"
            >
              <Layers className="h-4 w-4 mr-2" />
              {mapView === 'overview' ? 'Detailed' : 'Overview'}
            </Button>
            <Button variant="outline" size="icon" data-testid="button-zoom-in">
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" data-testid="button-zoom-out">
              <ZoomOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {/* Map Container */}
        <div className="relative h-96 bg-muted/20 rounded-lg border border-border/50 overflow-hidden">
          {/* Singapore Map Outline (Simplified) */}
          <div className="absolute inset-0">
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full text-muted-foreground/30"
              data-testid="svg-singapore-map"
            >
              {/* Simplified Singapore outline */}
              <path
                d="M20,30 L80,25 L85,45 L90,60 L80,75 L70,85 L40,90 L25,80 L15,65 L18,45 Z"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="0.5"
              />
              {/* Marina Bay area */}
              <circle cx="60" cy="70" r="3" fill="rgba(59, 130, 246, 0.2)" />
              {/* CBD area */}
              <circle cx="50" cy="55" r="2" fill="rgba(59, 130, 246, 0.1)" />
            </svg>
          </div>

          {/* Event Clusters */}
          {mapClusters.map((cluster) => (
            <div
              key={cluster.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              style={{
                left: `${cluster.position.x}%`,
                top: `${cluster.position.y}%`
              }}
              onClick={() => handleClusterClick(cluster)}
              data-testid={`cluster-${cluster.id}`}
            >
              <div className={`
                ${getClusterSize(cluster.eventCount)} 
                ${getClusterColor(cluster.eventCount)}
                rounded-full border-2 flex items-center justify-center 
                hover:scale-110 transition-all duration-200 shadow-lg
                ${selectedCluster === cluster.id ? 'ring-2 ring-primary ring-offset-2' : ''}
              `}>
                <span className="text-xs font-bold text-white">
                  {cluster.eventCount}
                </span>
              </div>
              
              {/* Region Label */}
              <div className="absolute top-full mt-1 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                <Badge 
                  variant="secondary" 
                  className="text-xs bg-background/90 backdrop-blur-sm"
                >
                  {cluster.region}
                </Badge>
              </div>
            </div>
          ))}

          {/* Navigation Controls */}
          <div className="absolute bottom-4 right-4">
            <Button
              variant="secondary"
              size="icon"
              className="bg-background/90 backdrop-blur-sm"
              data-testid="button-center-map"
            >
              <Navigation className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Selected Cluster Details */}
        {selectedCluster && (
          <div className="mt-4 p-4 bg-muted/30 rounded-lg border border-border/50">
            {(() => {
              const cluster = mapClusters.find(c => c.id === selectedCluster);
              if (!cluster) return null;
              
              return (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-lg" data-testid={`text-cluster-title-${cluster.id}`}>
                      {cluster.region} Events
                    </h4>
                    <Badge data-testid={`badge-cluster-count-${cluster.id}`}>
                      {cluster.eventCount} events
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    {cluster.events.slice(0, 3).map((event) => (
                      <div
                        key={event.id}
                        className="flex items-center justify-between p-2 bg-background/50 rounded border border-border/30 hover-elevate cursor-pointer"
                        onClick={() => handleEventClick(event.id)}
                        data-testid={`event-item-${event.id}`}
                      >
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{event.title}</p>
                          <p className="text-xs text-muted-foreground truncate">{event.venue}</p>
                        </div>
                        <Badge 
                          variant={event.cost === 'Free' ? 'secondary' : 'outline'}
                          className="ml-2"
                        >
                          {event.cost}
                        </Badge>
                      </div>
                    ))}
                    
                    {cluster.events.length > 3 && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full mt-2"
                        data-testid={`button-view-all-${cluster.id}`}
                      >
                        View All {cluster.eventCount} Events
                      </Button>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* Map Legend */}
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-primary"></div>
              <span>40+ events</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-chart-2"></div>
              <span>20-40 events</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-chart-3"></div>
              <span>Under 20 events</span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Filter className="h-3 w-3" />
            <span>Click clusters to filter events</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}