import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Clock, 
  Calendar, 
  ChevronLeft, 
  ChevronRight,
  AlertCircle,
  TrendingUp
} from "lucide-react";
import { useState } from "react";

interface TimelineEvent {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  date: string;
  venue: string;
  cost: 'free' | 'paid' | 'vip';
  category: string;
  attendees?: number;
}

interface TimelineVisualizationProps {
  onEventClick?: (eventId: string) => void;
  onTimeSlotSelect?: (timeSlot: string) => void;
  className?: string;
}

export default function TimelineVisualization({ 
  onEventClick, 
  onTimeSlotSelect, 
  className = "" 
}: TimelineVisualizationProps) {
  const [selectedDate, setSelectedDate] = useState("2024-09-30");
  const [viewMode, setViewMode] = useState<'day' | 'week'>('day');

  // todo: remove mock functionality - this should come from real event data
  const timelineEvents: TimelineEvent[] = [
    {
      id: "1",
      title: "Morning Crypto Breakfast",
      startTime: "08:00",
      endTime: "10:00",
      date: "2024-09-30",
      venue: "Marina Bay Sands",
      cost: "free",
      category: "Networking",
      attendees: 50
    },
    {
      id: "2", 
      title: "DeFi Technical Workshop",
      startTime: "10:30",
      endTime: "12:30",
      date: "2024-09-30",
      venue: "Raffles Hotel",
      cost: "paid",
      category: "Technical",
      attendees: 80
    },
    {
      id: "3",
      title: "Investor Lunch Meeting",
      startTime: "12:00",
      endTime: "14:00",
      date: "2024-09-30",
      venue: "Fullerton Hotel",
      cost: "vip",
      category: "VIP",
      attendees: 25
    },
    {
      id: "4",
      title: "Web3 Demo Day",
      startTime: "14:00",
      endTime: "17:00",
      date: "2024-09-30",
      venue: "Marina Bay Convention",
      cost: "free",
      category: "Demo",
      attendees: 200
    },
    {
      id: "5",
      title: "Evening Networking Party",
      startTime: "19:00",
      endTime: "23:00",
      date: "2024-09-30",
      venue: "Rooftop Bar Orchard",
      cost: "paid",
      category: "Networking",
      attendees: 150
    }
  ];

  const dates = [
    { date: "2024-09-29", label: "Mon 29", eventCount: 35 },
    { date: "2024-09-30", label: "Tue 30", eventCount: 42 },
    { date: "2024-10-01", label: "Wed 1", eventCount: 38 },
    { date: "2024-10-02", label: "Thu 2", eventCount: 45 },
    { date: "2024-10-03", label: "Fri 3", eventCount: 28 }
  ];

  const timeSlots = Array.from({ length: 24 }, (_, i) => {
    const hour = i.toString().padStart(2, '0');
    return `${hour}:00`;
  });

  const getEventsByDate = (date: string) => {
    return timelineEvents.filter(event => event.date === date);
  };

  const getEventsInTimeSlot = (hour: string) => {
    const hourNum = parseInt(hour.split(':')[0]);
    return getEventsByDate(selectedDate).filter(event => {
      const startHour = parseInt(event.startTime.split(':')[0]);
      const endHour = parseInt(event.endTime.split(':')[0]);
      return hourNum >= startHour && hourNum < endHour;
    });
  };

  const getConflictCount = (hour: string) => {
    return getEventsInTimeSlot(hour).length;
  };

  const handleEventClick = (eventId: string) => {
    onEventClick?.(eventId);
    console.log(`Timeline event clicked: ${eventId}`);
  };

  const handleTimeSlotClick = (timeSlot: string) => {
    onTimeSlotSelect?.(timeSlot);
    console.log(`Time slot selected: ${timeSlot}`);
  };

  const getCostColor = (cost: string) => {
    switch (cost) {
      case 'free': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'vip': return 'bg-chart-2/20 text-chart-2 border-chart-2/30';
      default: return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    }
  };

  const getEventPosition = (event: TimelineEvent) => {
    const startHour = parseInt(event.startTime.split(':')[0]);
    const startMinute = parseInt(event.startTime.split(':')[1]);
    const endHour = parseInt(event.endTime.split(':')[0]);
    const endMinute = parseInt(event.endTime.split(':')[1]);
    
    const startPosition = (startHour + startMinute / 60) * (100 / 24);
    const duration = (endHour + endMinute / 60) - (startHour + startMinute / 60);
    const width = duration * (100 / 24);
    
    return { left: `${startPosition}%`, width: `${width}%` };
  };

  return (
    <Card className={`${className} border-border/50`} data-testid="card-timeline-visualization">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Event Timeline
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === 'day' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('day')}
              data-testid="button-day-view"
            >
              Day View
            </Button>
            <Button
              variant={viewMode === 'week' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('week')}
              data-testid="button-week-view"
            >
              Week View
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {/* Date Navigation */}
        <div className="flex items-center gap-2 mb-6">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            data-testid="button-prev-date"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          
          <div className="flex-1 flex gap-2 overflow-x-auto">
            {dates.map((day) => (
              <Button
                key={day.date}
                variant={selectedDate === day.date ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedDate(day.date)}
                className="flex-shrink-0 flex flex-col items-center py-3 h-auto"
                data-testid={`button-date-${day.date}`}
              >
                <span className="text-xs font-medium">{day.label}</span>
                <Badge variant="secondary" className="mt-1 text-xs">
                  {day.eventCount}
                </Badge>
              </Button>
            ))}
          </div>
          
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            data-testid="button-next-date"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Timeline Grid */}
        <div className="relative">
          {/* Time Scale */}
          <div className="flex border-b border-border/50 pb-2 mb-4">
            {[6, 9, 12, 15, 18, 21].map((hour) => (
              <div key={hour} className="flex-1 text-center">
                <span className="text-sm text-muted-foreground">
                  {hour.toString().padStart(2, '0')}:00
                </span>
              </div>
            ))}
          </div>

          {/* Conflict Indicator */}
          <div className="grid grid-cols-24 gap-px mb-4" data-testid="conflict-indicator">
            {timeSlots.map((slot, index) => {
              const conflicts = getConflictCount(slot);
              return (
                <div
                  key={slot}
                  className={`h-2 rounded-sm cursor-pointer transition-colors ${
                    conflicts === 0 ? 'bg-muted/30' :
                    conflicts === 1 ? 'bg-blue-500/50' :
                    conflicts === 2 ? 'bg-orange-500/50' :
                    'bg-red-500/50'
                  }`}
                  onClick={() => handleTimeSlotClick(slot)}
                  data-testid={`time-slot-${index}`}
                  title={`${slot}: ${conflicts} event(s)`}
                />
              );
            })}
          </div>

          {/* Events Timeline */}
          <div className="relative h-64 bg-muted/10 rounded-lg border border-border/30 overflow-hidden">
            {getEventsByDate(selectedDate).map((event, index) => {
              const position = getEventPosition(event);
              return (
                <div
                  key={event.id}
                  className="absolute top-2 h-12 bg-card border border-border/50 rounded hover-elevate cursor-pointer shadow-sm"
                  style={{
                    ...position,
                    top: `${8 + index * 50}px`
                  }}
                  onClick={() => handleEventClick(event.id)}
                  data-testid={`timeline-event-${event.id}`}
                >
                  <div className="h-full flex items-center px-3 gap-2">
                    <Badge className={`text-xs ${getCostColor(event.cost)}`}>
                      {event.cost}
                    </Badge>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{event.title}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {event.startTime} - {event.endTime}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Empty State */}
            {getEventsByDate(selectedDate).length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <Calendar className="h-8 w-8 mx-auto mb-2" />
                  <p className="text-sm">No events scheduled for this date</p>
                </div>
              </div>
            )}
          </div>

          {/* Legend */}
          <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="h-2 w-4 bg-blue-500/50 rounded-sm"></div>
                <span>1 event</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-4 bg-orange-500/50 rounded-sm"></div>
                <span>2 events</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-4 bg-red-500/50 rounded-sm"></div>
                <span>3+ events</span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <AlertCircle className="h-3 w-3" />
              <span>Click time slots to filter events</span>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-muted/20 rounded-lg">
            <div className="flex items-center justify-center gap-1 text-primary mb-1">
              <TrendingUp className="h-4 w-4" />
              <span className="text-lg font-bold" data-testid="text-peak-hour">6 PM</span>
            </div>
            <p className="text-xs text-muted-foreground">Peak Hour</p>
          </div>
          
          <div className="text-center p-3 bg-muted/20 rounded-lg">
            <p className="text-lg font-bold text-primary" data-testid="text-total-events">
              {getEventsByDate(selectedDate).length}
            </p>
            <p className="text-xs text-muted-foreground">Events Today</p>
          </div>
          
          <div className="text-center p-3 bg-muted/20 rounded-lg">
            <p className="text-lg font-bold text-green-400" data-testid="text-free-events">
              {getEventsByDate(selectedDate).filter(e => e.cost === 'free').length}
            </p>
            <p className="text-xs text-muted-foreground">Free Events</p>
          </div>
          
          <div className="text-center p-3 bg-muted/20 rounded-lg">
            <p className="text-lg font-bold text-chart-2" data-testid="text-conflicts">
              {timeSlots.filter(slot => getConflictCount(slot) > 1).length}
            </p>
            <p className="text-xs text-muted-foreground">Time Conflicts</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}