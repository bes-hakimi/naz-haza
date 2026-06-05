// src/app/admin/reports/data/report.data.ts
import { SalesData, TopProduct, ReportSummary, StatsCardData } from '@/src/types/admin/report/report';
import { FiDollarSign, FiShoppingBag, FiUsers, FiPackage } from 'react-icons/fi';

export const salesData: SalesData[] = [
  { date: 'Mon', sales: 12500, orders: 45, avgOrderValue: 278 },
  { date: 'Tue', sales: 15800, orders: 52, avgOrderValue: 304 },
  { date: 'Wed', sales: 14200, orders: 48, avgOrderValue: 296 },
  { date: 'Thu', sales: 18900, orders: 61, avgOrderValue: 310 },
  { date: 'Fri', sales: 16700, orders: 55, avgOrderValue: 304 },
  { date: 'Sat', sales: 20300, orders: 68, avgOrderValue: 299 },
  { date: 'Sun', sales: 22500, orders: 74, avgOrderValue: 304 },
];

export const topProducts: TopProduct[] = [
  { id: '1', name: 'Leather Handbag', sales: 234, revenue: 18720, growth: 12.5 },
  { id: '2', name: 'Smart Watch', sales: 187, revenue: 14960, growth: 8.3 },
  { id: '3', name: 'Luxury Perfume', sales: 156, revenue: 12480, growth: -2.1 },
  { id: '4', name: 'Wireless Headset', sales: 98, revenue: 7840, growth: 15.7 },
  { id: '5', name: 'Sports Shoes', sales: 87, revenue: 6960, growth: 5.4 },
];

export const summary: ReportSummary = {
  totalRevenue: 189450,
  totalOrders: 1247,
  totalCustomers: 5432,
  totalProducts: 234,
  averageOrderValue: 152,
  conversionRate: 3.2,
  revenueChange: 18.5,
  ordersChange: 12.3,
};

export const statsCardsData: StatsCardData[] = [
  {
    id: '1',
    title: 'Total Revenue',
    value: summary.totalRevenue,
    change: summary.revenueChange,
    icon: FiDollarSign,
    iconColor: 'text-primary-600',
    bgColor: 'bg-primary-100',
    prefix: '$',
  },
  {
    id: '2',
    title: 'Total Orders',
    value: summary.totalOrders,
    change: summary.ordersChange,
    icon: FiShoppingBag,
    iconColor: 'text-secondary-600',
    bgColor: 'bg-secondary-100',
  },
  {
    id: '3',
    title: 'Customers',
    value: summary.totalCustomers,
    icon: FiUsers,
    iconColor: 'text-success-600',
    bgColor: 'bg-success-100',
  },
  {
    id: '4',
    title: 'Avg Order Value',
    value: summary.averageOrderValue,
    icon: FiPackage,
    iconColor: 'text-info-600',
    bgColor: 'bg-info-100',
    prefix: '$',
  },
];