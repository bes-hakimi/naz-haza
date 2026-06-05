
export interface OrderItem {
  id: string;
  productName: string;
  quantity: number;
  price: number;
  total: number;
  image?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  items: OrderItem[];
  totalAmount: number;
  shippingCost: number;
  tax: number;
  discount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: 'cash' | 'card' | 'online';
  paymentStatus: 'paid' | 'unpaid' | 'refunded';
  createdAt: string;
  deliveredAt?: string;
  notes?: string;
}

export interface OrderSummary {
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
  completedOrders: number;
  averageOrderValue: number;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export const orderStatusConfig: Record<OrderStatus, { label: string; color: string; bgColor: string }> = {
  pending: { label: 'در انتظار', color: 'text-yellow-600', bgColor: 'bg-yellow-50' },
  processing: { label: 'در حال پردازش', color: 'text-blue-600', bgColor: 'bg-blue-50' },
  shipped: { label: 'ارسال شده', color: 'text-purple-600', bgColor: 'bg-purple-50' },
  delivered: { label: 'تحویل شده', color: 'text-green-600', bgColor: 'bg-green-50' },
  cancelled: { label: 'لغو شده', color: 'text-red-600', bgColor: 'bg-red-50' },
};