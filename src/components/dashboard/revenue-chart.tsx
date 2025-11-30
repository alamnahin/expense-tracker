'use client';

import { useMemo } from 'react';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { useRevenue } from "@/hooks/use-revenue";
import { subDays, format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { Skeleton } from '../ui/skeleton';

export function RevenueChart() {
  const { revenue, loading } = useRevenue();

  const data = useMemo(() => {
    if (loading) return [];
    
    return Array.from({ length: 30 }).map((_, i) => {
      const date = subDays(new Date(), i);
      const revenueOnDate = revenue.filter(
        (rev) => format(rev.date, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
      ).reduce((sum, rev) => sum + rev.amount, 0);
      
      return {
        name: format(date, 'MMM d'),
        total: revenueOnDate,
      };
    }).reverse();
  }, [revenue, loading]);


  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenue - Last 30 Days</CardTitle>
      </CardHeader>
      <CardContent className="pl-2">
        {loading ? <Skeleton className="h-[350px] w-full" /> : (
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={data}>
              <XAxis
                dataKey="name"
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => formatCurrency(Number(value))}
              />
              <Tooltip 
                cursor={{ fill: 'hsl(var(--muted))' }}
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  borderColor: 'hsl(var(--border))'
                }}
                formatter={(value) => [formatCurrency(Number(value)), "Revenue"]}
              />
              <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}
