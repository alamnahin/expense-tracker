'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, CreditCard, Wallet } from "lucide-react";
import { useRevenue } from "@/hooks/use-revenue";
import { useExpenses } from "@/hooks/use-expenses";
import { formatCurrency } from "@/lib/utils";
import { Skeleton } from "../ui/skeleton";

export function StatsCards() {
  const { revenue, loading: revenueLoading } = useRevenue();
  const { expenses, loading: expensesLoading } = useExpenses();

  const totalRevenue = revenue.reduce((sum, item) => sum + item.amount, 0);
  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
  const netProfit = totalRevenue - totalExpenses;
  
  const loading = revenueLoading || expensesLoading;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {loading ? <Skeleton className="h-8 w-3/4" /> : <div className="font-headline text-2xl font-bold">{formatCurrency(totalRevenue)}</div>}
          <p className="text-xs text-muted-foreground">+20.1% from last month</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
          <CreditCard className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
           {loading ? <Skeleton className="h-8 w-3/4" /> : <div className="font-headline text-2xl font-bold">{formatCurrency(totalExpenses)}</div>}
          <p className="text-xs text-muted-foreground">+18.1% from last month</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
          <Wallet className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {loading ? <Skeleton className="h-8 w-3/4" /> : <div className="font-headline text-2xl font-bold">{formatCurrency(netProfit)}</div>}
          <p className="text-xs text-muted-foreground">+22.4% from last month</p>
        </CardContent>
      </Card>
    </div>
  );
}
