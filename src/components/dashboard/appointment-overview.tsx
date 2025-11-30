'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAppointments } from "@/hooks/use-appointments";
import { format } from 'date-fns';
import { Skeleton } from "../ui/skeleton";

export function AppointmentOverview() {
  const { appointments, loading } = useAppointments();

  const upcomingAppointments = appointments
    .filter((apt) => apt.start >= new Date())
    .slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Appointments</CardTitle>
        <CardDescription>
          {loading
            ? "Loading appointments..."
            : `You have ${upcomingAppointments.length} upcoming appointments.`
          }
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        {loading ? (
          Array.from({length: 3}).map((_, i) => (
            <div key={i} className="flex items-center gap-4">
              <Skeleton className="h-9 w-9 rounded-full" />
              <div className="grid gap-1 flex-1">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
              <Skeleton className="h-4 w-20" />
            </div>
          ))
        ) : upcomingAppointments.length > 0 ? (
          upcomingAppointments.map((apt) => (
            <div key={apt.id} className="flex items-center gap-4">
              <Avatar className="hidden h-9 w-9 sm:flex">
                <AvatarFallback>{apt.client.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="grid gap-1">
                <p className="text-sm font-medium leading-none">{apt.title}</p>
                <p className="text-sm text-muted-foreground">{apt.client}</p>
              </div>
              <div className="ml-auto font-medium text-sm">
                {format(apt.start, 'MMM d, h:mm a')}
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-muted-foreground text-center">No upcoming appointments.</p>
        )}
      </CardContent>
    </Card>
  );
}
