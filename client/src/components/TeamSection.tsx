import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Calendar, 
  ExternalLink,
  Mail,
  MessageCircle
} from "lucide-react";
import carolinaPhoto from "@assets/image_1758994539309.png";
import pedroPhoto from "@assets/image_1758994474540.png";
import victorPhoto from "@assets/image_1758994567873.png";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo: string;
  description: string;
  expertise: string[];
}

interface TeamSectionProps {
  className?: string;
}

export default function TeamSection({ className = "" }: TeamSectionProps) {
  const teamMembers: TeamMember[] = [
    {
      id: "carolina",
      name: "Carolina Isoppo",
      role: "Business Development Representative",
      photo: carolinaPhoto,
      description: "Leading business development initiatives and partner relationships in the Web3 space.",
      expertise: ["Business Development", "Partnership Strategy", "Client Relations"]
    },
    {
      id: "pedro",
      name: "Pedro Veiga",
      role: "Co-Founder",
      photo: pedroPhoto,
      description: "Co-founder driving MOIC Digital's technical vision and Web3 innovation strategy.",
      expertise: ["Web3 Architecture", "Technical Leadership", "Product Strategy"]
    },
    {
      id: "victor",
      name: "Victor Cioffi",
      role: "Head of Marketing",
      photo: victorPhoto,
      description: "Leading marketing strategy and brand positioning in the crypto and Web3 ecosystem.",
      expertise: ["Digital Marketing", "Brand Strategy", "Community Growth"]
    }
  ];

  const handleBookCall = () => {
    window.open("https://cal.com/carolina-moic/moic-site?month=2025-10", "_blank");
    console.log("Opening booking calendar");
  };

  const handleContact = (memberName: string) => {
    console.log(`Contacting ${memberName}`);
  };

  return (
    <section className={`${className} py-12 bg-muted/20`} data-testid="section-team">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-4">
            <MapPin className="h-5 w-5 text-primary" />
            <Badge className="bg-primary/20 text-primary border-primary/30">
              Live in Singapore
            </Badge>
          </div>
          
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">
            Meet Our Team in Singapore
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            Our MOIC Digital experts are attending Token2049 Singapore. 
            Connect with us to discuss your Web3 and crypto technology needs.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg"
              onClick={handleBookCall}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              data-testid="button-book-call"
            >
              <Calendar className="h-5 w-5 mr-2" />
              Book a Meeting
            </Button>
            
            <Button 
              size="lg"
              variant="outline"
              onClick={() => window.open("https://www.moicdigital.com/", "_blank")}
              data-testid="button-learn-more"
            >
              <ExternalLink className="h-5 w-5 mr-2" />
              Learn More About MOIC
            </Button>
          </div>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {teamMembers.map((member) => (
            <Card 
              key={member.id} 
              className="group hover-elevate overflow-hidden border-border/50 bg-card"
              data-testid={`card-team-${member.id}`}
            >
              <CardContent className="p-0">
                {/* Photo */}
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <img 
                    src={member.photo} 
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    data-testid={`img-team-${member.id}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                  
                  {/* Quick Contact Overlay */}
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="icon"
                      variant="secondary"
                      className="h-10 w-10 bg-background/90 backdrop-blur-sm"
                      onClick={() => handleContact(member.name)}
                      data-testid={`button-contact-${member.id}`}
                    >
                      <MessageCircle className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                {/* Member Info */}
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="font-semibold text-xl mb-1" data-testid={`text-name-${member.id}`}>
                      {member.name}
                    </h3>
                    <p className="text-primary font-medium mb-3" data-testid={`text-role-${member.id}`}>
                      {member.role}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {member.description}
                    </p>
                  </div>

                  {/* Expertise Tags */}
                  <div className="mb-4">
                    <p className="text-xs text-muted-foreground mb-2 font-medium">EXPERTISE</p>
                    <div className="flex flex-wrap gap-2">
                      {member.expertise.map((skill, index) => (
                        <Badge 
                          key={skill} 
                          variant="secondary" 
                          className="text-xs"
                          data-testid={`badge-expertise-${member.id}-${index}`}
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Contact Button */}
                  <Button
                    className="w-full mt-2"
                    variant="outline"
                    onClick={() => handleContact(member.name)}
                    data-testid={`button-connect-${member.id}`}
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Connect with {member.name.split(' ')[0]}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-10 p-6 bg-card rounded-lg border border-border/50">
          <h3 className="font-semibold text-lg mb-2">
            Ready to discuss your Web3 project?
          </h3>
          <p className="text-muted-foreground mb-4">
            Schedule a meeting with our team during Token2049 Singapore
          </p>
          <Button 
            size="lg"
            onClick={handleBookCall}
            className="bg-primary hover:bg-primary/90"
            data-testid="button-book-call-bottom"
          >
            <Calendar className="h-5 w-5 mr-2" />
            Book Your Meeting Now
          </Button>
        </div>
      </div>
    </section>
  );
}