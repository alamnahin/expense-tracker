import type { Revenue, Expense, Appointment } from '@/lib/types';
import { subDays, addDays, startOfToday, setHours } from 'date-fns';

const today = startOfToday();

// This data is now used to seed the database and not used directly in the components.
export const MOCK_REVENUE: Omit<Revenue, 'id'>[] = [
  { description: 'Web Design Project', amount: 2500, date: subDays(today, 2), category: 'Service Fees' },
  { description: 'E-commerce Site Maintenance', amount: 500, date: subDays(today, 5), category: 'Service Fees' },
  { description: 'Logo Design', amount: 750, date: subDays(today, 10), category: 'Product Sales' },
  { description: 'Consulting Call', amount: 300, date: subDays(today, 15), category: 'Consulting' },
  { description: 'Plugin Sales', amount: 120, date: subDays(today, 20), category: 'Product Sales' },
];

export const MOCK_EXPENSES: Omit<Expense, 'id'>[] = [
  { description: 'Software Subscription', amount: 49, date: subDays(today, 1), category: 'Utilities' },
  { description: 'Freelancer Payment', amount: 1000, date: subDays(today, 4), category: 'Salaries' },
  { description: 'Online Advertising', amount: 200, date: subDays(today, 8), category: 'Marketing' },
  { description: 'Office Supplies', amount: 75, date: subDays(today, 12), category: 'Office Supplies' },
  { description: 'Web Hosting', amount: 25, date: subDays(today, 18), category: 'Utilities' },
];

export const MOCK_APPOINTMENTS: Omit<Appointment, 'id'>[] = [
  { title: 'Project Kickoff - Acme Corp', start: setHours(today, 10), end: setHours(today, 11), client: 'Acme Corp' },
  { title: 'Design Review - Stark Industries', start: setHours(today, 14), end: setHours(today, 15), client: 'Stark Industries' },
  { title: 'Follow-up Call - Wayne Enterprises', start: setHours(addDays(today, 2), 11), end: setHours(addDays(today, 2), 11.5), client: 'Wayne Enterprises' },
  { title: 'Onboarding - Cyberdyne Systems', start: setHours(addDays(today, 3), 9), end: setHours(addDays(today, 3), 10), client: 'Cyberdyne Systems' },
];
