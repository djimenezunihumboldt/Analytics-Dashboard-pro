export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  status: 'active' | 'inactive';
  lastActive: Date;
  department: string;
}

export interface SalesData {
  month: string;
  revenue: number;
  orders: number;
  customers: number;
}

export interface MetricCard {
  id: string;
  title: string;
  value: string;
  change: number;
  trend: 'up' | 'down' | 'stable';
  icon: string;
  color: string;
}

export interface ChartData {
  name: string;
  value: number;
  color?: string;
}

export interface FilterOptions {
  dateRange: string;
  department: string;
  status: string;
}