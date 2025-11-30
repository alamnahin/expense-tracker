export type Revenue = {
  id: string;
  description: string;
  amount: number;
  date: Date;
  category: 'Product Sales' | 'Service Fees' | 'Consulting' | 'Other';
};

export type Expense = {
  id: string;
  description: string;
  amount: number;
  date: Date;
  category: 'Salaries' | 'Marketing' | 'Office Supplies' | 'Utilities' | 'Other';
};

export type Appointment = {
  id: string;
  title: string;
  start: Date;
  end: Date;
  client: string;
};
