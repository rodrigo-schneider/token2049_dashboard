import TimelineVisualization from '../TimelineVisualization';

export default function TimelineVisualizationExample() {
  const handleEventClick = (eventId: string) => {
    console.log(`Timeline event clicked: ${eventId}`);
  };

  const handleTimeSlotSelect = (timeSlot: string) => {
    console.log(`Time slot selected: ${timeSlot}`);
  };

  return (
    <div className="max-w-6xl">
      <TimelineVisualization 
        onEventClick={handleEventClick}
        onTimeSlotSelect={handleTimeSlotSelect}
      />
    </div>
  );
}