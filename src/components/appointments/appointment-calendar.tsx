'use client';

import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { useAppointments } from '@/hooks/use-appointments';
import { format, isSameDay } from 'date-fns';
import type { Appointment } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { DayContent, DayContentProps } from 'react-day-picker';

const CustomDayContent = (props: DayContentProps) => {
  const { appointments } = useAppointments();
  const dayAppointments = appointments.filter((apt) =>
    isSameDay(apt.start, props.date)
  );

  return (
    <div className="relative h-full w-full">
      <DayContent {...props} />
      {dayAppointments.length > 0 && (
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex space-x-0.5">
          {dayAppointments.slice(0, 3).map((_, i) => (
            <div key={i} className="h-1 w-1 rounded-full bg-primary" />
          ))}
        </div>
      )}
    </div>
  );
};


export function AppointmentCalendar() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const { appointments, loading } = useAppointments();

  const appointmentsOnSelectedDay = date
    ? appointments.filter((apt) => isSameDay(apt.start, date))
    : [];

  return (
    <div className="lg:flex lg:gap-8">
      <div className="flex-shrink-0">
        {loading ? <Skeleton className="h-[300px] w-[280px] rounded-md border" /> :
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md border"
            components={{
              DayContent: CustomDayContent,
            }}
          />
        }
      </div>
      <div className="mt-8 lg:mt-0 flex-1">
        <h3 className="font-headline text-lg font-semibold mb-4">
          Appointments on {date ? format(date, 'MMMM d, yyyy') : 'selected day'}
        </h3>
        <div className="space-y-4">
          {loading ? (
            <div className="space-y-2">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
            </div>
          ) : appointmentsOnSelectedDay.length > 0 ? (
            appointmentsOnSelectedDay.map((apt: Appointment) => (
              <div key={apt.id} className="p-4 rounded-lg border bg-card">
                <p className="font-semibold">{apt.title}</p>
                <p className="text-sm text-muted-foreground">{apt.client}</p>
                <p className="text-sm text-muted-foreground">
                  {format(apt.start, 'h:mm a')} - {format(apt.end, 'h:mm a')}
                </p>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">No appointments for this day.</p>
          )}
        </div>
      </div>
    </div>
  );
}
