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

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-50 text-green-600';
      case 'unpaid': return 'bg-red-50 text-red-600';
      case 'refunded': return 'bg-gray-100 text-gray-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* اطلاعات سفارش */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-linear-to-r from-gray-50 to-white">
          <div className="flex flex-wrap justify-between items-start gap-4">
            <div>
              <h3 className="text-lg font-bold text-gray-800">
                سفارش #{order.orderNumber}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                ثبت شده در تاریخ {order.createdAt}
              </p>
            </div>
            <OrderStatusBadge status={order.status} />
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* اطلاعات مشتری */}
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-800 border-r-2 border-primary-500 pr-3">
                اطلاعات مشتری
              </h4>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="text-gray-500 w-24 inline-block">نام:</span>
                  <span className="text-gray-800">{order.customerName}</span>
                </p>
                <p>
                  <span className="text-gray-500 w-24 inline-block">ایمیل:</span>
                  <span className="text-gray-800">{order.customerEmail}</span>
                </p>
                <p>
                  <span className="text-gray-500 w-24 inline-block">تلفن:</span>
                  <span className="text-gray-800">{order.customerPhone}</span>
                </p>
                <p>
                  <span className="text-gray-500 w-24 inline-block align-top">آدرس:</span>
                  <span className="text-gray-800">{order.customerAddress}</span>
                </p>
              </div>
            </div>

            {/* اطلاعات پرداخت */}
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-800 border-r-2 border-primary-500 pr-3">
                اطلاعات پرداخت
              </h4>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="text-gray-500 w-32 inline-block">روش پرداخت:</span>
                  <span className="text-gray-800">{getPaymentMethodLabel(order.paymentMethod)}</span>
                </p>
                <p>
                  <span className="text-gray-500 w-32 inline-block">وضعیت پرداخت:</span>
                  <span className={`inline-flex px-2 py-0.5 text-xs rounded-full ${getPaymentStatusColor(order.paymentStatus)}`}>
                    {getPaymentStatusLabel(order.paymentStatus)}
                  </span>
                </p>
                {order.deliveredAt && (
                  <p>
                    <span className="text-gray-500 w-32 inline-block">تاریخ تحویل:</span>
                    <span className="text-gray-800">{order.deliveredAt}</span>
                  </p>
                )}
              </div>
            </div>
          </div>

          {order.notes && (
            <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-100">
              <p className="text-sm text-yellow-700">
                <span className="font-medium">📝 یادداشت:</span> {order.notes}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* اقلام سفارش */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
          <h3 className="font-bold text-gray-800">🛍️ اقلام سفارش</h3>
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
              {order.items.map((item, index) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {item.image && (
                        <div className="w-12 h-12 relative rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                          <Image 
                            src={item.image} 
                            alt={item.productName} 
                            width={48} 
                            height={48} 
                            className="object-cover" 
                          />
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-medium text-gray-800">{item.productName}</p>
                        <p className="text-xs text-gray-400">کد: {item.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {formatCurrency(item.price)}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 rounded-lg text-sm font-medium text-gray-800">
                      {item.quantity}
                    </span>
                   </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-800">
                    {formatCurrency(item.total)}
                   </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-50 border-t border-gray-200">
              <tr className="hover:bg-gray-100 transition-colors">
                <td colSpan={3} className="px-6 py-3 text-sm text-gray-600 text-left">
                  جمع جزء
                </td>
                <td className="px-6 py-3 text-sm text-gray-800">
                  {formatCurrency(order.totalAmount - order.shippingCost - order.tax + order.discount)}
                </td>
               </tr>
              <tr className="hover:bg-gray-100 transition-colors">
                <td colSpan={3} className="px-6 py-3 text-sm text-gray-600 text-left">
                  هزینه ارسال
                </td>
                <td className="px-6 py-3 text-sm text-gray-800">
                  {formatCurrency(order.shippingCost)}
                </td>
               </tr>
              <tr className="hover:bg-gray-100 transition-colors">
                <td colSpan={3} className="px-6 py-3 text-sm text-gray-600 text-left">
                  مالیات
                </td>
                <td className="px-6 py-3 text-sm text-gray-800">
                  {formatCurrency(order.tax)}
                </td>
               </tr>
              {order.discount > 0 && (
                <tr className="hover:bg-gray-100 transition-colors">
                  <td colSpan={3} className="px-6 py-3 text-sm text-error-600 text-left">
                    تخفیف
                  </td>
                  <td className="px-6 py-3 text-sm text-error-600">
                    -{formatCurrency(order.discount)}
                  </td>
                 </tr>
              )}
              <tr className="border-t-2 border-gray-200 bg-gray-100">
                <td colSpan={3} className="px-6 py-4 text-base font-bold text-gray-800 text-left">
                  مجموع کل
                </td>
                <td className="px-6 py-4 text-base font-bold text-primary-600">
                  {formatCurrency(order.totalAmount)}
                </td>
               </tr>
            </tfoot>
           </table>
        </div>
      </div>
    </div>
  );
}