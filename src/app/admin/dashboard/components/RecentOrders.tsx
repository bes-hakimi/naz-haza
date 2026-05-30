// src/app/admin/dashboard/components/RecentOrders.tsx
'use client';

import { OrderItem, orderStatusConfig } from '@/src/types/admin/dashboard';
import { FiEye, FiMoreVertical } from 'react-icons/fi';
import Button from '@/src/components/ui/Button';

interface RecentOrdersProps {
  orders: OrderItem[];
}

export default function RecentOrders({ orders }: RecentOrdersProps) {
  const formatPrice = (price: number) => {
    return price.toLocaleString('fa-IR') + ' تومان';
  };

  const getPaymentIcon = (method: string) => {
    switch (method) {
      case 'online':
        return '💳';
      case 'card':
        return '💳';
      case 'cash':
        return '💵';
      default:
        return '💰';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm">
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-800">سفارشات اخیر</h3>
          <Button variant="ghost" size="sm">
            مشاهده همه
            <FiEye className="mr-2 w-4 h-4" />
          </Button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr className="text-right">
              <th className="px-6 py-3 text-xs font-medium text-gray-500">شماره سفارش</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">مشتری</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">مبلغ</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">وضعیت</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">تاریخ</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map((order) => {
              const status = orderStatusConfig[order.status];
              return (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-gray-800">{order.orderNumber}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-700">{order.customerName}</span>
                      <span className="text-lg">{getPaymentIcon(order.paymentMethod)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-gray-800">{formatPrice(order.totalAmount)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-lg ${status.bgColor} ${status.color}`}>
                      {status.label}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-500">{order.createdAt}</span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                      <FiMoreVertical className="w-4 h-4 text-gray-400" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}