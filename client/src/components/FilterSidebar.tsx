import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { 
  CalendarIcon, 
  MapPin, 
  Clock, 
  DollarSign, 
  Filter,
  X,
  Tag
} from "lucide-react";
import { useState } from "react";
import { format } from "date-fns";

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
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [dateRange, setDateRange] = useState<{from: Date | undefined; to: Date | undefined}>({
    from: selectedDateRange ? new Date(selectedDateRange.start) : undefined,
    to: selectedDateRange ? new Date(selectedDateRange.end) : undefined,
  });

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
    console.log('All filters cleared');
  };

  const activeFilterCount = 
    (freeEventsOnly ? 1 : 0) +
    selectedRegions.length +
    selectedTimeSlots.length +
    selectedCategories.length +
    selectedPriceRanges.length +
    (selectedDateRange ? 1 : 0);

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

        {/* Date Filter */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2 font-medium">
            <CalendarIcon className="h-4 w-4" />
            Date Range
          </Label>
          <Popover open={isDatePickerOpen} onOpenChange={setIsDatePickerOpen}>
            <PopoverTrigger asChild>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                data-testid="button-date-picker"
              >
                <CalendarIcon className="h-4 w-4 mr-2" />
                {dateRange.from && dateRange.to ? (
                  `${format(dateRange.from, "MMM dd")} - ${format(dateRange.to, "MMM dd, yyyy")}`
                ) : selectedDateRange ? (
                  'Sep 29 - Oct 3, 2024'
                ) : (
                  'Select Date Range'
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="range"
                defaultMonth={dateRange.from || new Date(2024, 8, 29)} // September 2024
                selected={{from: dateRange.from, to: dateRange.to}}
                onSelect={(range) => {
                  if (range) {
                    setDateRange({
                      from: range.from,
                      to: range.to
                    });
                    if (range.from && range.to) {
                      // Apply the date range filter
                      const newDateRange = {
                        start: format(range.from, "yyyy-MM-dd"),
                        end: format(range.to, "yyyy-MM-dd")
                      };
                      onFilterChange?.('dateRange', newDateRange);
                      setIsDatePickerOpen(false);
                    }
                  }
                }}
                numberOfMonths={2}
                disabled={(date) => 
                  date < new Date(2024, 8, 18) || // September 18, 2024
                  date > new Date(2024, 9, 10)   // October 10, 2024
                }
              />
              <div className="p-3 border-t">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    setDateRange({from: undefined, to: undefined});
                    onFilterChange?.('dateRange', null);
                    setIsDatePickerOpen(false);
                  }}
                >
                  Clear Date Range
                </Button>
              </div>
            </PopoverContent>
          </Popover>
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