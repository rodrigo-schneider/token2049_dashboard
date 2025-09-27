import InteractiveMap from '../InteractiveMap';

export default function InteractiveMapExample() {
  const handleEventSelect = (eventId: string) => {
    console.log(`Event selected: ${eventId}`);
  };

  const handleRegionSelect = (region: string) => {
    console.log(`Region selected: ${region}`);
  };

  return (
    <div className="max-w-4xl">
      <InteractiveMap 
        onEventSelect={handleEventSelect}
        onRegionSelect={handleRegionSelect}
      />
    </div>
  );
}