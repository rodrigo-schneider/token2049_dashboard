import { Button } from "@/components/ui/button";
import { Menu, Search, Bell, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import moicLogo from "@assets/MOIC_Logo_Blue_1758993398796.png";
import tokenLogo from "@assets/TOKEN2049 Logo_1758993401702.png";
import { completeEventsData } from '@/data/completeEventsData';

interface HeaderProps {
  onMenuClick?: () => void;
  onSearchClick?: () => void;
  onFilterClick?: () => void;
}

export default function Header({ onMenuClick, onSearchClick, onFilterClick }: HeaderProps) {
  const totalEvents = completeEventsData.length;
  
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-md">
      <div className="flex h-16 items-center px-4 md:px-6 gap-3 md:gap-6">
        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden flex-shrink-0"
          onClick={onMenuClick}
          data-testid="button-menu-toggle"
        >
          <Menu className="h-5 w-5" />
        </Button>
        
        {/* Logo Section - Responsive */}
        <div className="flex items-center gap-1 sm:gap-3 flex-shrink-0">
          <img 
            src={moicLogo} 
            alt="MOIC Digital" 
            className="h-5 sm:h-8 w-auto"
            data-testid="img-moic-logo"
          />
          <div className="hidden sm:block w-px h-6 bg-border" />
          <a 
            href="https://www.asia.token2049.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xs:block"
            data-testid="link-token2049-official"
          >
            <img 
              src={tokenLogo} 
              alt="Token2049" 
              className="h-4 sm:h-6 w-auto hover:opacity-80 transition-opacity"
              data-testid="img-token2049-logo"
            />
          </a>
        </div>

        {/* Spacer */}
        <div className="flex-1"></div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onSearchClick}
            className="md:hidden"
            data-testid="button-search-mobile"
          >
            <Search className="h-5 w-5" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onFilterClick}
            className="md:hidden relative"
            data-testid="button-filter-mobile"
          >
            <Filter className="h-5 w-5" />
            <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs bg-primary">
              3
            </Badge>
          </Button>

          <div className="hidden md:block">
            <Badge variant="secondary" data-testid="badge-event-count">
              {totalEvents}+ Events
            </Badge>
          </div>
        </div>
      </div>
    </header>
  );
}