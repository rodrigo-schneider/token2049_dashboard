import { Button } from "@/components/ui/button";
import { Menu, Search, Bell, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import moicLogo from "@assets/MOIC_Logo_Blue_1758993398796.png";
import tokenLogo from "@assets/TOKEN2049 Logo_1758993401702.png";

interface HeaderProps {
  onMenuClick?: () => void;
  onSearchClick?: () => void;
  onFilterClick?: () => void;
}

export default function Header({ onMenuClick, onSearchClick, onFilterClick }: HeaderProps) {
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
          <img 
            src={tokenLogo} 
            alt="Token2049" 
            className="h-4 sm:h-6 w-auto hidden xs:block"
            data-testid="img-token2049-logo"
          />
        </div>

        {/* Title - Responsive with Better Spacing */}
        <div className="flex-1 min-w-0 mx-1 sm:mx-4 md:mx-6">
          <h1 className="font-display font-semibold text-xs sm:text-sm md:text-lg lg:text-xl text-foreground text-center md:text-left lg:text-center truncate">
            <span className="hidden xs:inline">Singapore Side Events Dashboard</span>
            <span className="xs:hidden">Singapore Events</span>
          </h1>
        </div>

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

          <Button
            variant="ghost"
            size="icon"
            className="hidden md:flex"
            data-testid="button-notifications"
          >
            <Bell className="h-5 w-5" />
          </Button>

          <div className="hidden md:block">
            <Badge variant="secondary" data-testid="badge-event-count">
              200+ Events
            </Badge>
          </div>
        </div>
      </div>
    </header>
  );
}