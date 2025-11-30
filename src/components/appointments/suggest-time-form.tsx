'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { suggestAppointmentTime, AppointmentTimeSuggestionOutput } from '@/ai/flows/appointment-time-suggestion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  resourceAvailability: z.string().min(1, 'Resource availability is required.'),
  historicalBookingData: z.string().min(1, 'Historical data is required.'),
  appointmentDuration: z.string().min(1, 'Duration is required.'),
  preferredTime: z.string().optional(),
});

export function SuggestTimeForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<AppointmentTimeSuggestionOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      resourceAvailability: "Staff A is available from 9 AM to 5 PM. Room 1 is open all day.",
      historicalBookingData: "Most bookings are on weekdays between 10 AM and 3 PM. Tuesdays are busiest.",
      appointmentDuration: "30",
      preferredTime: "Tuesday around 11 AM",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSuggestion(null);
    try {
      const result = await suggestAppointmentTime(values);
      setSuggestion(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'AI Suggestion Failed',
        description: 'Could not generate a suggestion. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Appointment Suggester
            </CardTitle>
            <CardDescription>
              Let AI find the best time for your next appointment based on your resources and data.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <FormField
              control={form.control}
              name="resourceAvailability"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Resource Availability</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Staff availability, room bookings" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="historicalBookingData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Historical Booking Data</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Peak hours, popular days" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="appointmentDuration"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Duration (minutes)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="preferredTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Preferred Time (optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Tomorrow afternoon" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
          <CardFooter className="flex-col items-start gap-4">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Suggesting...
                </>
              ) : (
                'Suggest Time'
              )}
            </Button>
            {suggestion && (
              <div className="w-full rounded-lg border bg-accent/50 p-4">
                <h4 className="font-semibold text-accent-foreground">Suggested Time: {suggestion.suggestedTime}</h4>
                <p className="text-sm text-muted-foreground mt-1">{suggestion.reason}</p>
              </div>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
