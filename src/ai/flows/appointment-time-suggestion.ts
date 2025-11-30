'use server';

/**
 * @fileOverview AI-powered appointment time suggestion flow.
 *
 * This file defines a Genkit flow that suggests optimal appointment times based on resource availability and historical booking data.
 *
 * @interface AppointmentTimeSuggestionInput - Defines the input schema for the appointment time suggestion flow.
 * @interface AppointmentTimeSuggestionOutput - Defines the output schema for the appointment time suggestion flow.
 * @function suggestAppointmentTime - An async function that calls the appointment time suggestion flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AppointmentTimeSuggestionInputSchema = z.object({
  resourceAvailability: z.string().describe('The availability of resources, including staff and equipment.'),
  historicalBookingData: z.string().describe('Historical appointment booking data, including past appointment times and durations.'),
  appointmentDuration: z.string().describe('The duration of the appointment in minutes.'),
  preferredTime: z.string().optional().describe('The user preferred time for appointment.'),
});
export type AppointmentTimeSuggestionInput = z.infer<typeof AppointmentTimeSuggestionInputSchema>;

const AppointmentTimeSuggestionOutputSchema = z.object({
  suggestedTime: z.string().describe('The suggested appointment time.'),
  reason: z.string().describe('The reason for the suggested time.'),
});
export type AppointmentTimeSuggestionOutput = z.infer<typeof AppointmentTimeSuggestionOutputSchema>;

export async function suggestAppointmentTime(input: AppointmentTimeSuggestionInput): Promise<AppointmentTimeSuggestionOutput> {
  return appointmentTimeSuggestionFlow(input);
}

const appointmentTimeSuggestionPrompt = ai.definePrompt({
  name: 'appointmentTimeSuggestionPrompt',
  input: {schema: AppointmentTimeSuggestionInputSchema},
  output: {schema: AppointmentTimeSuggestionOutputSchema},
  prompt: `You are an AI assistant that suggests the best appointment time based on resource availability and historical booking data.

  Consider the following information:
  Resource Availability: {{{resourceAvailability}}}
  Historical Booking Data: {{{historicalBookingData}}}
  Appointment Duration: {{{appointmentDuration}}} minutes
  Preferred Time: {{{preferredTime}}}

  Suggest an optimal appointment time and explain the reason for your suggestion.
  If the preferred time is not available, suggest an alternative time.
  Output should be a JSON object that conforms to AppointmentTimeSuggestionOutputSchema.`, 
});

const appointmentTimeSuggestionFlow = ai.defineFlow(
  {
    name: 'appointmentTimeSuggestionFlow',
    inputSchema: AppointmentTimeSuggestionInputSchema,
    outputSchema: AppointmentTimeSuggestionOutputSchema,
  },
  async input => {
    const {output} = await appointmentTimeSuggestionPrompt(input);
    return output!;
  }
);
