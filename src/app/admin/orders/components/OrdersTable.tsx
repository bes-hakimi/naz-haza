// src/app/admin/orders/components/OrdersTable.tsx
'use client';

import { Order } from '@/src/types/admin/orders/order';
import OrderStatusBadge from './OrderStatusBadge';

interface OrdersTableProps {
  orders: Order[];
  onRowClick: (order: Order) => void;
  onStatusChange: (id: string, status: Order['status']) => void;
}

export default function OrdersTable({ orders, onRowClick, onStatusChange }: OrdersTableProps) {
  const formatCurrency = (amount: number) => {
    return '$' + amount.toLocaleString('en-US');
  };

  const getPaymentIcon = (method: string) => {
    switch (method) {
      case 'online': return '💳';
      case 'card': return '💳';
      case 'cash': return '💵';
      default: return '💰';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'text-green-600 bg-green-50';
      case 'unpaid': return 'text-red-600 bg-red-50';
      case 'refunded': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPaymentStatusLabel = (status: string) => {
    switch (status) {
      case 'paid': return 'پرداخت شده';
      case 'unpaid': return 'پرداخت نشده';
      case 'refunded': return 'برگشت داده شده';
      default: return status;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-right">
              <th className="px-6 py-3 text-xs font-medium text-gray-500">سفارش</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">مشتری</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">تاریخ</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">تعداد اقلام</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">مجموع</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">پرداخت</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">وضعیت</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map((order) => (
              <tr
                key={order.id}
                onClick={() => onRowClick(order)}
                className="hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <td className="px-6 py-4">
                  <div>
                    <p className="text-sm font-medium text-gray-800">{order.orderNumber}</p>
                    <p className="text-xs text-gray-400">{order.paymentMethod === 'cash' ? 'نقدی' : order.paymentMethod === 'card' ? 'کارت' : 'آنلاین'}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div>
                    <p className="text-sm text-gray-800">{order.customerName}</p>
                    <p className="text-xs text-gray-400">{order.customerEmail}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-600">{order.createdAt}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-600">{order.items.length} قلم</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-bold text-gray-800">{formatCurrency(order.totalAmount)}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{getPaymentIcon(order.paymentMethod)}</span>
                    <span className={`inline-flex px-2 py-1 text-xs rounded-full ${getPaymentStatusColor(order.paymentStatus)}`}>
                      {getPaymentStatusLabel(order.paymentStatus)}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div onClick={(e) => e.stopPropagation()}>
                    <select
                      value={order.status}
                      onChange={(e) => onStatusChange(order.id, e.target.value as Order['status'])}
                      className="text-sm border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:border-primary-500"
                    >
                      <option value="pending">در انتظار</option>
                      <option value="processing">در حال پردازش</option>
                      <option value="shipped">ارسال شده</option>
                      <option value="delivered">تحویل شده</option>
                      <option value="cancelled">لغو شده</option>
                    </select>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}