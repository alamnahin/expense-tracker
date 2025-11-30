import { ExpenseBreakdownChart } from "@/components/reports/expense-breakdown-chart";

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="font-headline text-3xl font-bold tracking-tight">
        Reports
      </h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <ExpenseBreakdownChart />
        </div>
      </div>
    </div>
  );
}
