import { User, SalesData, MetricCard, ChartData } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    role: 'Senior Developer',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'active',
    lastActive: new Date('2024-01-15T10:30:00'),
    department: 'Engineering'
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.chen@company.com',
    role: 'Product Manager',
    avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'active',
    lastActive: new Date('2024-01-15T11:45:00'),
    department: 'Product'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@company.com',
    role: 'UX Designer',
    avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'inactive',
    lastActive: new Date('2024-01-14T16:20:00'),
    department: 'Design'
  },
  {
    id: '4',
    name: 'David Kim',
    email: 'david.kim@company.com',
    role: 'Data Analyst',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'active',
    lastActive: new Date('2024-01-15T09:15:00'),
    department: 'Analytics'
  },
  {
    id: '5',
    name: 'Lisa Thompson',
    email: 'lisa.thompson@company.com',
    role: 'Marketing Director',
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'active',
    lastActive: new Date('2024-01-15T12:00:00'),
    department: 'Marketing'
  }
];

export const salesData: SalesData[] = [
  { month: 'Jan', revenue: 45000, orders: 120, customers: 89 },
  { month: 'Feb', revenue: 52000, orders: 145, customers: 102 },
  { month: 'Mar', revenue: 48000, orders: 132, customers: 95 },
  { month: 'Apr', revenue: 61000, orders: 167, customers: 118 },
  { month: 'May', revenue: 55000, orders: 152, customers: 108 },
  { month: 'Jun', revenue: 67000, orders: 184, customers: 135 },
  { month: 'Jul', revenue: 72000, orders: 201, customers: 149 },
  { month: 'Aug', revenue: 68000, orders: 189, customers: 142 },
  { month: 'Sep', revenue: 74000, orders: 207, customers: 156 },
  { month: 'Oct', revenue: 82000, orders: 225, customers: 171 },
  { month: 'Nov', revenue: 89000, orders: 248, customers: 189 },
  { month: 'Dec', revenue: 95000, orders: 267, customers: 203 }
];

export const metricCards: MetricCard[] = [
  {
    id: '1',
    title: 'Total Revenue',
    value: '$847,290',
    change: 12.5,
    trend: 'up',
    icon: 'CurrencyDollarIcon',
    color: 'from-emerald-500 to-emerald-600'
  },
  {
    id: '2',
    title: 'Total Orders',
    value: '2,437',
    change: 8.2,
    trend: 'up',
    icon: 'ShoppingCartIcon',
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: '3',
    title: 'Active Users',
    value: '1,865',
    change: -2.1,
    trend: 'down',
    icon: 'UsersIcon',
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: '4',
    title: 'Conversion Rate',
    value: '3.24%',
    change: 0.8,
    trend: 'up',
    icon: 'ChartBarIcon',
    color: 'from-orange-500 to-orange-600'
  }
];

export const departmentData: ChartData[] = [
  { name: 'Engineering', value: 35, color: '#3B82F6' },
  { name: 'Product', value: 25, color: '#8B5CF6' },
  { name: 'Design', value: 20, color: '#F59E0B' },
  { name: 'Marketing', value: 15, color: '#10B981' },
  { name: 'Analytics', value: 5, color: '#EF4444' }
];

export const performanceData: ChartData[] = [
  { name: 'Q1 2023', value: 85 },
  { name: 'Q2 2023', value: 92 },
  { name: 'Q3 2023', value: 88 },
  { name: 'Q4 2023', value: 95 },
  { name: 'Q1 2024', value: 97 }
];