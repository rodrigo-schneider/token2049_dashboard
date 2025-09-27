import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { 
  Calendar, 
  MapPin, 
  Clock, 
  DollarSign, 
  Filter,
  X,
  Tag
} from "lucide-react";
import { useState } from "react";

interface FilterSidebarProps {
  onClose?: () => void;
  className?: string;
}

export default function FilterSidebar({ onClose, className = "" }: FilterSidebarProps) {
  // todo: remove mock functionality - these should be real filter states
  const [freeEventsOnly, setFreeEventsOnly] = useState(false);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [selectedTimeSlots, setSelectedTimeSlots] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);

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

  const toggleFilter = (item: string, currentList: string[], setter: (list: string[]) => void) => {
    if (currentList.includes(item)) {
      setter(currentList.filter(i => i !== item));
    } else {
      setter([...currentList, item]);
    }
  };

  const clearAllFilters = () => {
    setFreeEventsOnly(false);
    setSelectedRegions([]);
    setSelectedTimeSlots([]);
    setSelectedCategories([]);
    setSelectedPriceRanges([]);
    console.log('All filters cleared');
  };

  const activeFilterCount = 
    (freeEventsOnly ? 1 : 0) +
    selectedRegions.length +
    selectedTimeSlots.length +
    selectedCategories.length +
    selectedPriceRanges.length;

  return (
    <Card className={`${className} border-border/50`} data-testid="card-filter-sidebar">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            <CardTitle className="text-lg">Filters</CardTitle>
            {activeFilterCount > 0 && (
              <Badge variant="secondary" data-testid="badge-active-filters">
                {activeFilterCount}
              </Badge>
            )}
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
              onCheckedChange={setFreeEventsOnly}
              data-testid="switch-free-events"
            />
          </div>
        </div>

        <Separator />

        {/* Date Filter */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2 font-medium">
            <Calendar className="h-4 w-4" />
            Date Range
          </Label>
          <Button 
            variant="outline" 
            className="w-full justify-start"
            data-testid="button-date-picker"
          >
            Sep 29 - Oct 3, 2024
          </Button>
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
                onClick={() => toggleFilter(region, selectedRegions, setSelectedRegions)}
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
                onClick={() => toggleFilter(slot, selectedTimeSlots, setSelectedTimeSlots)}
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
                onClick={() => toggleFilter(category, selectedCategories, setSelectedCategories)}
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
                onClick={() => toggleFilter(range, selectedPriceRanges, setSelectedPriceRanges)}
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