
export interface StatsCardData {
  id: string;
  title: string;
  value: number | string;
  change: number;
  changeType: 'increase' | 'decrease';
  icon: React.ElementType;
  iconColor: string;
  bgColor: string;
}

export interface OrderItem {
  id: string;
  orderNumber: string;
  customerName: string;
  customerAvatar?: string;
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  paymentMethod: 'cash' | 'card' | 'online';
}

export interface ProductItem {
  id: string;
  name: string;
  price: number;
  sales: number;
  revenue: number;
  growth: number;
  image?: string;
}

export interface ActivityItem {
  id: string;
  type: 'order' | 'user' | 'product' | 'review' | 'payment';
  title: string;
  description: string;
  time: string;
  isRead: boolean;
  user?: {
    name: string;
    avatar?: string;
  };
}

export interface ChartData {
  name: string;
  sales: number;
  orders: number;
  visitors: number;
}

export type ChartType = 'sales' | 'orders' | 'visitors';
export type ChartFilter = 'day' | 'week' | 'month' | 'year';

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export const orderStatusConfig: Record<OrderStatus, { label: string; color: string; bgColor: string }> = {
  pending: { label: 'در انتظار', color: 'text-yellow-600', bgColor: 'bg-yellow-50' },
  processing: { label: 'در حال پردازش', color: 'text-blue-600', bgColor: 'bg-blue-50' },
  shipped: { label: 'ارسال شده', color: 'text-purple-600', bgColor: 'bg-purple-50' },
  delivered: { label: 'تحویل شده', color: 'text-green-600', bgColor: 'bg-green-50' },
  cancelled: { label: 'لغو شده', color: 'text-red-600', bgColor: 'bg-red-50' },
};