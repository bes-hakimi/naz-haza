import {
  SalesData,
  TopProduct,
  ReportSummary,
  StatsCardData,
} from '@/src/types/admin/report/report';

import {
  FiDollarSign,
  FiShoppingBag,
  FiUsers,
  FiPackage,
} from 'react-icons/fi';

// 📊 Sales Chart Data
export const salesData: SalesData[] = [
  { date: 'دوشنبه', sales: 12500, orders: 45, avgOrderValue: 278 },
  { date: 'سه‌شنبه', sales: 15800, orders: 52, avgOrderValue: 304 },
  { date: 'چهارشنبه', sales: 14200, orders: 48, avgOrderValue: 296 },
  { date: 'پنج‌شنبه', sales: 18900, orders: 61, avgOrderValue: 310 },
  { date: 'جمعه', sales: 16700, orders: 55, avgOrderValue: 304 },
  { date: 'شنبه', sales: 20300, orders: 68, avgOrderValue: 299 },
  { date: 'یک‌شنبه', sales: 22500, orders: 74, avgOrderValue: 304 },
];

// 🏆 محصولات برتر
export const topProducts: TopProduct[] = [
  { id: '1', name: 'کیف چرمی دست‌دوز', sales: 234, revenue: 18720, growth: 12.5 },
  { id: '2', name: 'ساعت هوشمند', sales: 187, revenue: 14960, growth: 8.3 },
  { id: '3', name: 'عطر لوکس', sales: 156, revenue: 12480, growth: -2.1 },
  { id: '4', name: 'هدست بی‌سیم', sales: 98, revenue: 7840, growth: 15.7 },
  { id: '5', name: 'کفش ورزشی', sales: 87, revenue: 6960, growth: 5.4 },
];

// 📈 خلاصه گزارش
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

// 📊 کارت‌های آماری داشبورد
export const statsCardsData: StatsCardData[] = [
  {
    id: '1',
    title: 'مجموع درآمد',
    value: summary.totalRevenue,
    change: summary.revenueChange,
    icon: FiDollarSign,
    iconColor: 'text-primary-600',
    bgColor: 'bg-primary-100',
    prefix: '$',
  },
  {
    id: '2',
    title: 'تعداد سفارشات',
    value: summary.totalOrders,
    change: summary.ordersChange,
    icon: FiShoppingBag,
    iconColor: 'text-secondary-600',
    bgColor: 'bg-secondary-100',
  },
  {
    id: '3',
    title: 'مشتریان',
    value: summary.totalCustomers,
    icon: FiUsers,
    iconColor: 'text-success-600',
    bgColor: 'bg-success-100',
  },
  {
    id: '4',
    title: 'میانگین ارزش سفارش',
    value: summary.averageOrderValue,
    icon: FiPackage,
    iconColor: 'text-blue-600',
    bgColor: 'bg-blue-100',
    prefix: '$',
  },
];