import { Calendar, CalendarGrid, CalendarHeader } from "@/components/kit/calendar";

// A fixed month, so the server and the browser render the same dates.
const booked = ["2026-12-24", "2026-12-25", "2026-12-26"];

export function CalendarDemo() {
  return (
    <Calendar mode="range" defaultValue={["2026-12-14", "2026-12-18"]} unavailable={booked}>
      <CalendarHeader />
      <CalendarGrid />
    </Calendar>
  );
}
