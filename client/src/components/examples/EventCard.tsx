import EventCard from '../EventCard';
import rooftopImage from "@assets/generated_images/Rooftop_networking_venue_Singapore_9080e299.png";
import ballroomImage from "@assets/generated_images/VIP_summit_ballroom_venue_f137dde9.png";
import conventionImage from "@assets/generated_images/Marina_Bay_convention_center_9d66ffba.png";

export default function EventCardExample() {
  // todo: remove mock functionality
  const mockEvents = [
    {
      id: "1",
      title: "Crypto Venture Capital Night - Exclusive Networking",
      date: "Sep 30, 2024",
      startTime: "7:00 PM",
      endTime: "11:00 PM",
      venue: "Marina Bay Rooftop",
      address: "10 Bayfront Ave, Marina Bay Sands, Singapore",
      cost: { type: 'free' as const },
      category: "Networking",
      featured: true,
      attendees: 150,
      image: rooftopImage,
      registrationUrl: "https://luma.com/example",
      isSaved: false
    },
    {
      id: "2", 
      title: "DeFi Summit 2024: The Future of Finance",
      date: "Oct 1, 2024",
      startTime: "9:00 AM",
      endTime: "5:00 PM",
      venue: "Raffles Hotel Ballroom",
      address: "1 Beach Rd, Raffles Hotel, Singapore",
      cost: { type: 'paid' as const, price: "$199" },
      category: "Summit",
      attendees: 300,
      image: ballroomImage,
      registrationUrl: "https://luma.com/example2",
      isSaved: true
    },
    {
      id: "3",
      title: "Web3 Developer Workshop - Build on Ethereum",
      date: "Oct 2, 2024", 
      startTime: "2:00 PM",
      endTime: "6:00 PM",
      venue: "Marina Bay Convention Center",
      address: "Marina Bay Convention Centre, Singapore",
      cost: { type: 'vip' as const, price: "$499" },
      category: "Technical",
      attendees: 80,
      image: conventionImage,
      registrationUrl: "https://luma.com/example3",
      isSaved: false
    }
  ];

  const handleSave = (id: string) => {
    console.log(`Save event ${id}`);
  };

  const handleShare = (id: string) => {
    console.log(`Share event ${id}`);
  };

  const handleRegister = (url: string) => {
    console.log(`Register at ${url}`);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {mockEvents.map((event) => (
        <EventCard
          key={event.id}
          {...event}
          onSave={handleSave}
          onShare={handleShare}
          onRegister={handleRegister}
        />
      ))}
    </div>
  );
}