import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  X, 
  Calendar,
  MapPin,
  Tag,
  Sparkles
} from "lucide-react";
import { useState, useRef, useEffect, useMemo } from "react";
import { 
  completeEventsData, 
  getUniqueVenues, 
  getUniqueCategories, 
  getUniqueOrganizers 
} from "@/data/completeEventsData";

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  className?: string;
}

interface Suggestion {
  id: string;
  text: string;
  type: 'event' | 'venue' | 'category' | 'organizer';
  icon: React.ReactNode;
}

export default function SearchBar({ 
  placeholder = "Search events, venues, or organizers...", 
  onSearch,
  className = ""
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Generate suggestions from real event data
  const suggestions: Suggestion[] = useMemo(() => {
    const eventSuggestions = completeEventsData
      .slice(0, 10) // Limit to top events
      .map((event, index) => ({
        id: `event-${event.id}`,
        text: event.title,
        type: 'event' as const,
        icon: <Calendar className="h-4 w-4" />
      }));
    
    const venueSuggestions = getUniqueVenues()
      .slice(0, 8)
      .map((venue, index) => ({
        id: `venue-${index}`,
        text: venue,
        type: 'venue' as const,
        icon: <MapPin className="h-4 w-4" />
      }));
    
    const categorySuggestions = getUniqueCategories()
      .slice(0, 6)
      .map((category, index) => ({
        id: `category-${index}`,
        text: category,
        type: 'category' as const,
        icon: <Tag className="h-4 w-4" />
      }));
    
    const organizerSuggestions = getUniqueOrganizers()
      .slice(0, 5)
      .map((organizer, index) => ({
        id: `organizer-${index}`,
        text: organizer,
        type: 'organizer' as const,
        icon: <Sparkles className="h-4 w-4" />
      }));
    
    return [
      ...eventSuggestions,
      ...venueSuggestions,
      ...categorySuggestions,
      ...organizerSuggestions
    ];
  }, []);

  const filteredSuggestions = suggestions.filter(suggestion =>
    suggestion.text.toLowerCase().includes(query.toLowerCase())
  );

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
    onSearch?.(searchQuery);
    setShowSuggestions(false);
    console.log(`Searching for: ${searchQuery}`);
  };

  const handleInputChange = (value: string) => {
    setQuery(value);
    setShowSuggestions(value.length > 0);
  };

  const handleSuggestionClick = (suggestion: Suggestion) => {
    handleSearch(suggestion.text);
  };

  const clearSearch = () => {
    setQuery("");
    setShowSuggestions(false);
    onSearch?.("");
    inputRef.current?.focus();
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (inputRef.current && !inputRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'event': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'venue': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'category': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'organizer': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      default: return 'bg-muted';
    }
  };

  return (
    <div className={`relative ${className}`} data-testid="container-search">
      {/* Search Input */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            ref={inputRef}
            type="text"
            placeholder={placeholder}
            value={query}
            onChange={(e) => handleInputChange(e.target.value)}
            onFocus={() => setShowSuggestions(query.length > 0)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleSearch(query);
              } else if (e.key === 'Escape') {
                setShowSuggestions(false);
              }
            }}
            className="pl-10 pr-4 h-11"
            data-testid="input-search"
          />
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleSearch(query)}
          className="h-11 px-4 flex-shrink-0 hover:bg-primary hover:text-primary-foreground transition-colors"
          data-testid="button-search-enter"
        >
          <Search className="h-4 w-4" />
        </Button>
      </div>

      {/* Search Suggestions */}
      {showSuggestions && filteredSuggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto" data-testid="container-suggestions">
          <div className="p-2">
            <p className="text-xs text-muted-foreground mb-2 px-2">
              Suggestions
            </p>
            {filteredSuggestions.slice(0, 6).map((suggestion) => (
              <button
                key={suggestion.id}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full flex items-center gap-3 p-3 rounded-md hover-elevate text-left"
                data-testid={`suggestion-${suggestion.id}`}
              >
                <div className="flex-shrink-0">
                  {suggestion.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block text-sm font-medium text-foreground truncate">
                    {suggestion.text}
                  </span>
                </div>
                <Badge 
                  variant="outline" 
                  className={`text-xs ${getTypeColor(suggestion.type)}`}
                >
                  {suggestion.type}
                </Badge>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Popular Searches (when no query) */}
    </div>
  );
}