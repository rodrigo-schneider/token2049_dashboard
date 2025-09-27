import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Calendar, 
  ExternalLink,
  Mail,
  Linkedin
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
  linkedin: string;
  email: string;
}

interface TeamSectionProps {
  className?: string;
}

export default function TeamSection({ className = "" }: TeamSectionProps) {
  const teamMembers: TeamMember[] = [
    {
      id: "pedro",
      name: "Pedro Veiga",
      role: "Co-Founder",
      photo: pedroPhoto,
      description: "Co-founder driving MOIC Digital's technical vision and Web3 innovation strategy.",
      linkedin: "https://br.linkedin.com/in/pedro-veiga-726592226",
      email: "pedro@moicdigital.com"
    },
    {
      id: "carolina",
      name: "Carolina Isoppo",
      role: "Business Development Representative",
      photo: carolinaPhoto,
      description: "Leading business development initiatives and partner relationships in the Web3 space.",
      linkedin: "https://br.linkedin.com/in/carolina-isoppo-b68610192/pt",
      email: "carolina@moicdigital.com"
    },
    {
      id: "victor",
      name: "Victor Cioffi",
      role: "Head of Marketing",
      photo: victorPhoto,
      description: "Leading marketing strategy and brand positioning in the crypto and Web3 ecosystem.",
      linkedin: "https://br.linkedin.com/in/victor-cioffi-15218b213",
      email: "cioffi@moicdigital.com"
    }
  ];

  const handleBookCall = () => {
    window.open("https://cal.com/carolina-moic/moic-site?month=2025-10", "_blank");
    console.log("Opening booking calendar");
  };

  const handleLinkedInClick = (linkedinUrl: string) => {
    window.open(linkedinUrl, "_blank");
    console.log(`Opening LinkedIn profile`);
  };

  const handleEmailClick = (email: string) => {
    window.location.href = `mailto:${email}`;
    console.log(`Opening email to ${email}`);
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
                <div className="relative h-36 sm:h-40 overflow-hidden">
                  <img 
                    src={member.photo} 
                    alt={member.name}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    data-testid={`img-team-${member.id}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                </div>

                {/* Member Info */}
                <div className="p-5">
                  <div className="mb-4">
                    <h3 className="font-semibold text-lg mb-1" data-testid={`text-name-${member.id}`}>
                      {member.name}
                    </h3>
                    <p className="text-primary font-medium mb-2" data-testid={`text-role-${member.id}`}>
                      {member.role}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {member.description}
                    </p>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-2">
                    <div className="text-xs text-muted-foreground">
                      <span className="font-medium">Email:</span> <span data-testid={`text-email-${member.id}`}>{member.email}</span>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        className="flex-1"
                        variant="outline"
                        size="sm"
                        onClick={() => handleLinkedInClick(member.linkedin)}
                        data-testid={`button-linkedin-${member.id}`}
                      >
                        <Linkedin className="h-4 w-4 mr-1" />
                        LinkedIn
                      </Button>
                      <Button
                        className="flex-1"
                        variant="outline"
                        size="sm"
                        onClick={() => handleEmailClick(member.email)}
                        data-testid={`button-email-${member.id}`}
                      >
                        <Mail className="h-4 w-4 mr-1" />
                        Email
                      </Button>
                    </div>
                  </div>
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

        {/* Dashboard Credits */}
        <div className="text-center mt-8 p-4 bg-muted/30 rounded-lg border border-border/30">
          <h4 className="font-medium text-sm mb-2 text-foreground">
            Dashboard created by Rodrigo
          </h4>
          <p className="text-xs text-muted-foreground mb-3">
            To include your event in this dashboard, please contact:
          </p>
          <div className="space-y-2 text-xs">
            <div className="flex justify-center items-center gap-2">
              <Mail className="h-3 w-3 text-muted-foreground" />
              <span className="text-muted-foreground">Email:</span>
              <span className="font-medium" data-testid="text-rodrigo-email">rodrigo@moicdigital.com</span>
            </div>
            <div className="flex justify-center items-center gap-2">
              <Linkedin className="h-3 w-3 text-muted-foreground" />
              <span className="text-muted-foreground">LinkedIn:</span>
              <Button
                variant="ghost"
                size="sm"
                className="p-0 h-auto text-xs underline hover:no-underline"
                onClick={() => window.open("https://br.linkedin.com/in/rodrigoschneiderscofano", "_blank")}
                data-testid="button-rodrigo-linkedin"
              >
                rodrigoschneiderscofano
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}