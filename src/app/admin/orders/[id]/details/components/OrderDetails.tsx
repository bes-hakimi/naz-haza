// src/app/admin/orders/components/OrderDetails.tsx
'use client';

import Image from 'next/image';
import { Order } from '@/src/types/admin/orders/order';
import OrderStatusBadge from '../../../components/OrderStatusBadge';

interface OrderDetailsProps {
  order: Order;
}

export default function OrderDetails({ order }: OrderDetailsProps) {
  const formatCurrency = (amount: number) => {
    return '$' + amount.toLocaleString('en-US');
  };

  const getPaymentMethodLabel = (method: string) => {
    switch (method) {
      case 'online': return 'آنلاین';
      case 'card': return 'کارت';
      case 'cash': return 'نقدی';
      default: return method;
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
    <div className="space-y-6">
      {/* اطلاعات سفارش */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold text-gray-800">سفارش #{order.orderNumber}</h3>
            <p className="text-sm text-gray-500">ثبت شده در تاریخ {order.createdAt}</p>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          {/* اطلاعات مشتری */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">اطلاعات مشتری</h4>
            <div className="space-y-1 text-sm">
              <p className="text-gray-600">{order.customerName}</p>
              <p className="text-gray-600">{order.customerEmail}</p>
              <p className="text-gray-600">{order.customerPhone}</p>
              <p className="text-gray-600">{order.customerAddress}</p>
            </div>
          </div>

          {/* اطلاعات پرداخت */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">اطلاعات پرداخت</h4>
            <div className="space-y-1 text-sm">
              <p className="text-gray-600">روش پرداخت: {getPaymentMethodLabel(order.paymentMethod)}</p>
              <p className="text-gray-600">وضعیت پرداخت: {getPaymentStatusLabel(order.paymentStatus)}</p>
              {order.deliveredAt && (
                <p className="text-gray-600">تاریخ تحویل: {order.deliveredAt}</p>
              )}
            </div>
          </div>
        </div>

        {order.notes && (
          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">یادداشت: {order.notes}</p>
          </div>
        )}
      </div>

      {/* اقلام سفارش */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="font-bold text-gray-800">اقلام سفارش</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr className="text-right">
                <th className="px-6 py-3 text-xs font-medium text-gray-500">محصول</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500">قیمت</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500">تعداد</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500">مجموع</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {order.items.map((item) => (
                <tr key={item.id}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {item.image && (
                        <div className="w-10 h-10 relative rounded-lg overflow-hidden">
                          <Image src={item.image} alt={item.productName} width={40} height={40} className="object-cover" />
                        </div>
                      )}
                      <span className="text-sm text-gray-800">{item.productName}</span>
                    </div>
                   </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{formatCurrency(item.price)}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.quantity}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-800">{formatCurrency(item.total)}</td>
                 </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-50">
              <tr>
                <td colSpan={3} className="px-6 py-3 text-sm font-medium text-gray-600 text-left">جمع جزء</td>
                <td className="px-6 py-3 text-sm text-gray-800">{formatCurrency(order.totalAmount - order.shippingCost - order.tax + order.discount)}</td>
              </tr>
              <tr>
                <td colSpan={3} className="px-6 py-3 text-sm font-medium text-gray-600 text-left">هزینه ارسال</td>
                <td className="px-6 py-3 text-sm text-gray-800">{formatCurrency(order.shippingCost)}</td>
              </tr>
              <tr>
                <td colSpan={3} className="px-6 py-3 text-sm font-medium text-gray-600 text-left">مالیات</td>
                <td className="px-6 py-3 text-sm text-gray-800">{formatCurrency(order.tax)}</td>
              </tr>
              {order.discount > 0 && (
                <tr>
                  <td colSpan={3} className="px-6 py-3 text-sm font-medium text-gray-600 text-left">تخفیف</td>
                  <td className="px-6 py-3 text-sm text-error-600">-{formatCurrency(order.discount)}</td>
                </tr>
              )}
              <tr className="border-t border-gray-200">
                <td colSpan={3} className="px-6 py-3 text-base font-bold text-gray-800 text-left">مجموع کل</td>
                <td className="px-6 py-3 text-base font-bold text-gray-800">{formatCurrency(order.totalAmount)}</td>
              </tr>
            </tfoot>
           </table>
        </div>
      </div>
    </div>
  );
}