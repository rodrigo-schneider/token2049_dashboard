import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  MapPin, 
  Clock, 
  Calendar, 
  Users, 
  ExternalLink, 
  Bookmark, 
  Share2,
  DollarSign
} from "lucide-react";

interface EventCardProps {
  id: string;
  title: string | null;
  date: string | null;
  startTime: string | null;
  endTime: string | null;
  venue: string | null;
  address: string | null;
  cost: {
    type: 'free' | 'paid' | 'vip' | 'invitation-only' | 'unknown';
    price?: string;
  };
  category: string | null;
  featured?: boolean;
  attendees?: number | null;
  image?: string | null;
  registrationUrl?: string;
  isSaved?: boolean;
  onSave?: (id: string) => void;
  onShare?: (id: string) => void;
  onRegister?: (url: string) => void;
}

export default function EventCard({
  id,
  title,
  date,
  startTime,
  endTime,
  venue,
  address,
  cost,
  category,
  featured = false,
  attendees,
  image,
  registrationUrl,
  isSaved = false,
  onSave,
  onShare,
  onRegister
}: EventCardProps) {
  const handleSave = () => {
    onSave?.(id);
    console.log(`Event ${id} ${isSaved ? 'unsaved' : 'saved'}`);
  };

  const handleShare = () => {
    onShare?.(id);
    console.log(`Event ${id} shared`);
  };

  const handleRegister = () => {
    if (registrationUrl) {
      onRegister?.(registrationUrl);
      console.log(`Registering for event ${id}`);
    }
  };

  const getCostBadge = () => {
    switch (cost.type) {
      case 'free':
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Free</Badge>;
      case 'invitation-only':
        return <Badge className="bg-chart-2/20 text-chart-2 border-chart-2/30">Invite Only</Badge>;
      case 'paid':
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">{cost.price || 'Paid'}</Badge>;
      case 'unknown':
        return <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/30">Preço não disponível</Badge>;
      default:
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">{cost.price || 'Paid'}</Badge>;
    }
  };

  return (
    <Card className="group hover-elevate overflow-hidden border-border/50 flex flex-col" data-testid={`card-event-${id}`}>
      {/* Event Image */}
      {image && (
        <div className="relative h-32 overflow-hidden">
          <img 
            src={image} 
            alt={venue || 'Event venue'}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            data-testid={`img-event-${id}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          
          {/* Badges Overlay */}
          <div className="absolute top-4 left-4 flex gap-2">
            {featured && (
              <Badge className="bg-primary/90 text-primary-foreground border-0">
                Featured
              </Badge>
            )}
            {getCostBadge()}
          </div>
          
          {/* Quick Actions Overlay */}
          <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 bg-background/80 backdrop-blur-sm"
              onClick={handleSave}
              data-testid={`button-save-${id}`}
            >
              <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 bg-background/80 backdrop-blur-sm"
              onClick={handleShare}
              data-testid={`button-share-${id}`}
            >
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
      
      <CardContent className="p-3 flex flex-col flex-1">
        {/* Category & Attendees */}
        <div className="flex items-center justify-between mb-2">
          <Badge variant="secondary" className="text-xs">
            {category || 'Categoria não disponível'}
          </Badge>
          {attendees && (
            <div className="flex items-center gap-1 text-muted-foreground text-sm">
              <Users className="h-4 w-4" />
              <span data-testid={`text-attendees-${id}`}>{attendees}+</span>
            </div>
          )}
        </div>
        
        {/* Title */}
        <h3 className="font-semibold text-sm mb-2 line-clamp-2 group-hover:text-primary transition-colors" data-testid={`text-title-${id}`}>
          {title || 'Título não disponível'}
        </h3>
        
        {/* Date & Time - Mobile Friendly */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mb-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span data-testid={`text-date-${id}`}>
              {date || 'Data não disponível'}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span data-testid={`text-time-${id}`}>
              {startTime && endTime 
                ? `${startTime} - ${endTime}` 
                : 'Horário não disponível'}
            </span>
          </div>
        </div>
        
        {/* Venue */}
        <div className="flex items-start gap-2 mb-2 text-xs">
          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium text-foreground" data-testid={`text-venue-${id}`}>
              {venue || 'Local não disponível'}
            </p>
            <p className="text-muted-foreground line-clamp-1" data-testid={`text-address-${id}`}>
              {address || 'Endereço não disponível'}
            </p>
          </div>
        </div>
        
        {/* Cost */}
        {cost.price && (
          <div className="flex items-center gap-2 mb-2 text-xs">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium" data-testid={`text-cost-${id}`}>
              {cost.type === 'free' ? 'Free Event' : cost.price}
            </span>
          </div>
        )}
        
        {/* Actions - Enhanced Mobile Touch Targets */}
        <div className="flex gap-2 mt-auto pt-2">
          <Button 
            className="flex-1 h-9 text-xs" 
            onClick={handleRegister}
            disabled={!registrationUrl}
            data-testid={`button-register-${id}`}
          >
            <ExternalLink className="h-4 w-4 mr-1" />
            Register
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9 flex-shrink-0"
            onClick={handleSave}
            data-testid={`button-save-detail-${id}`}
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}