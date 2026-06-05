export interface SalesData {
  date: string;
  sales: number;
  orders: number;
  avgOrderValue: number;
}

export interface TopProduct {
  id: string;
  name: string;
  sales: number;
  revenue: number;
  growth: number;
}

export interface ReportSummary {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
  averageOrderValue: number;
  conversionRate: number;
  revenueChange: number;
  ordersChange: number;
}

export interface StatsCardData {
  id: string;
  title: string;
  value: number;
  change?: number;
  icon: React.ElementType;
  iconColor: string;
  bgColor: string;
  prefix?: string;
  suffix?: string;
}