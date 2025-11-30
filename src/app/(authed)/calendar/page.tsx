import { AppointmentCalendar } from "@/components/appointments/appointment-calendar";
import { SuggestTimeForm } from "@/components/appointments/suggest-time-form";

export default function CalendarPage() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="font-headline text-3xl font-bold tracking-tight">Calendar & Appointments</h1>
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <AppointmentCalendar />
        </div>
        <div>
          <SuggestTimeForm />
        </div>
      </div>
    </div>
  );
}
