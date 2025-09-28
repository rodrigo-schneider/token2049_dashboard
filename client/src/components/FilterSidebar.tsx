import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { 
  CalendarIcon, 
  MapPin, 
  Clock, 
  DollarSign, 
  Filter,
  X,
  Tag
} from "lucide-react";
import { useState, useEffect } from "react";

interface FilterSidebarProps {
  onClose?: () => void;
  className?: string;
  onFilterChange?: (filterType: string, value: any) => void;
  activeFilters?: {
    freeOnly: boolean;
    regions: string[];
    categories: string[];
    priceRanges: string[];
    timeSlots?: string[];
    dateRange?: { start: string; end: string } | null;
  };
}

export default function FilterSidebar({ 
  onClose, 
  className = "",
  onFilterChange,
  activeFilters = {
    freeOnly: false,
    regions: [],
    categories: [],
    priceRanges: [],
    timeSlots: [],
    dateRange: null
  }
}: FilterSidebarProps) {
  // Use props or local state as fallback
  const freeEventsOnly = activeFilters.freeOnly;
  const selectedRegions = activeFilters.regions;
  const selectedCategories = activeFilters.categories;
  const selectedPriceRanges = activeFilters.priceRanges;
  const selectedTimeSlots = activeFilters.timeSlots || [];
  const selectedDateRange = activeFilters.dateRange;
  const [selectedEventDates, setSelectedEventDates] = useState<string[]>([]);

  // Available event dates from Token2049 Singapore
  const eventDates = [
    { label: "29th September", value: "2024-09-29" },
    { label: "30th September", value: "2024-09-30" },
    { label: "1st October", value: "2024-10-01" },
    { label: "2nd October", value: "2024-10-02" },
    { label: "3rd October", value: "2024-10-03" },
    { label: "5th October", value: "2024-10-05" }
  ];

  // Sync selectedEventDates with activeFilters.dateRange
  useEffect(() => {
    if (selectedDateRange && selectedDateRange.start && selectedDateRange.end) {
      // Convert dateRange back to selectedEventDates
      const eventDatesInRange = eventDates
        .filter(eventDate => {
          const eventDateObj = new Date(eventDate.value);
          const startDate = new Date(selectedDateRange.start);
          const endDate = new Date(selectedDateRange.end);
          return eventDateObj >= startDate && eventDateObj <= endDate;
        })
        .map(eventDate => eventDate.value);
      
      setSelectedEventDates(eventDatesInRange);
    } else {
      setSelectedEventDates([]);
    }
  }, [selectedDateRange]);

  const regions = [
    "Marina Bay", "Orchard", "CBD", "Sentosa", "Raffles Place", "Clarke Quay"
  ];

  const timeSlots = [
    "Morning (6AM-12PM)", "Afternoon (12PM-6PM)", "Evening (6PM-12AM)", "Late Night (12AM+)"
  ];

  const categories = [
    "Networking", "Summit", "Demo Day", "VIP", "Entertainment", "Technical", "Workshop"
  ];

  const priceRanges = [
    "Free", "Under $50", "$50-200", "$200-500", "$500+"
  ];

  const toggleFilter = (filterType: string, item: string) => {
    onFilterChange?.(filterType, item);
    console.log(`Toggling filter: ${filterType} - ${item}`);
  };

  const clearAllFilters = () => {
    onFilterChange?.('freeOnly', false);
    activeFilters.regions.forEach(region => onFilterChange?.('regions', region));
    activeFilters.categories.forEach(category => onFilterChange?.('categories', category));
    activeFilters.priceRanges.forEach(price => onFilterChange?.('priceRanges', price));
    activeFilters.timeSlots?.forEach(slot => onFilterChange?.('timeSlots', slot));
    if (activeFilters.dateRange) {
      onFilterChange?.('dateRange', null);
    }
    setSelectedEventDates([]);
    console.log('All filters cleared');
  };

  const activeFilterCount = 
    (freeEventsOnly ? 1 : 0) +
    selectedRegions.length +
    selectedTimeSlots.length +
    selectedCategories.length +
    selectedPriceRanges.length +
    selectedEventDates.length;

  return (
    <Card className={`${className} border-border/50`} data-testid="card-filter-sidebar">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            <CardTitle className="text-lg">Filters</CardTitle>
          </div>
          {onClose && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="md:hidden"
              data-testid="button-close-filters"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
        {activeFilterCount > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={clearAllFilters}
            className="w-full mt-2"
            data-testid="button-clear-filters"
          >
            Clear All Filters
          </Button>
        )}
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Free Events Toggle */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="free-events" className="flex items-center gap-2 font-medium">
              <DollarSign className="h-4 w-4" />
              Free Events Only
            </Label>
            <Switch
              id="free-events"
              checked={freeEventsOnly}
              onCheckedChange={(checked) => onFilterChange?.('freeOnly', checked)}
              data-testid="switch-free-events"
            />
          </div>
        </div>

        <Separator />

        {/* Event Dates Filter */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2 font-medium">
            <CalendarIcon className="h-4 w-4" />
            Event Dates
          </Label>
          <div className="space-y-2">
            {eventDates.map((eventDate) => (
              <Badge
                key={eventDate.value}
                variant={selectedEventDates.includes(eventDate.value) ? "default" : "outline"}
                className="cursor-pointer hover-elevate w-full justify-center"
                onClick={() => {
                  let newSelected: string[];
                  
                  if (selectedEventDates.includes(eventDate.value)) {
                    // Remove the date
                    newSelected = selectedEventDates.filter(d => d !== eventDate.value);
                  } else {
                    // Add the date
                    newSelected = [...selectedEventDates, eventDate.value];
                  }
                  
                  // Update date range filter immediately
                  if (newSelected.length === 0) {
                    onFilterChange?.('dateRange', null);
                  } else {
                    const sortedDates = newSelected.sort();
                    onFilterChange?.('dateRange', { 
                      start: sortedDates[0], 
                      end: sortedDates[sortedDates.length - 1] 
                    });
                  }
                  
                  console.log(`Event date ${selectedEventDates.includes(eventDate.value) ? 'removed' : 'added'}: ${eventDate.value}`);
                }}
                data-testid={`badge-event-date-${eventDate.value}`}
              >
                {eventDate.label}
              </Badge>
            ))}
          </div>
        </div>

        <Separator />

        {/* Region Filter */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2 font-medium">
            <MapPin className="h-4 w-4" />
            Singapore Regions
          </Label>
          <div className="flex flex-wrap gap-2">
            {regions.map((region) => (
              <Badge
                key={region}
                variant={selectedRegions.includes(region) ? "default" : "outline"}
                className="cursor-pointer hover-elevate"
                onClick={() => toggleFilter('regions', region)}
                data-testid={`badge-region-${region.toLowerCase().replace(' ', '-')}`}
              >
                {region}
              </Badge>
            ))}
          </div>
        </div>

        <Separator />

        {/* Time Slots */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2 font-medium">
            <Clock className="h-4 w-4" />
            Time Slots
          </Label>
          <div className="space-y-2">
            {timeSlots.map((slot) => (
              <Badge
                key={slot}
                variant={selectedTimeSlots.includes(slot) ? "default" : "outline"}
                className="cursor-pointer hover-elevate w-full justify-center"
                onClick={() => toggleFilter('timeSlots', slot)}
                data-testid={`badge-timeslot-${slot.split(' ')[0].toLowerCase()}`}
              >
                {slot}
              </Badge>
            ))}
          </div>
        </div>

        <Separator />

        {/* Categories */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2 font-medium">
            <Tag className="h-4 w-4" />
            Event Categories
          </Label>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategories.includes(category) ? "default" : "outline"}
                className="cursor-pointer hover-elevate"
                onClick={() => toggleFilter('categories', category)}
                data-testid={`badge-category-${category.toLowerCase()}`}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        <Separator />

        {/* Price Ranges */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2 font-medium">
            <DollarSign className="h-4 w-4" />
            Price Ranges
          </Label>
          <div className="space-y-2">
            {priceRanges.map((range) => (
              <Badge
                key={range}
                variant={selectedPriceRanges.includes(range) ? "default" : "outline"}
                className="cursor-pointer hover-elevate w-full justify-center"
                onClick={() => toggleFilter('priceRanges', range)}
                data-testid={`badge-price-${range.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              >
                {range}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}