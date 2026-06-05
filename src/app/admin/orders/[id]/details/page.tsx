// src/app/admin/orders/[id]/details/page.tsx
'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { FiArrowRight, FiPrinter } from 'react-icons/fi';
import Button from '@/src/components/ui/Button';
import OrderDetails from './components/OrderDetails';
import { ordersData } from '@/src/data/admin/orders/order';

export default function OrderDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const order = ordersData.find(o => o.id === id);

  if (!order) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">سفارش مورد نظر یافت نشد</p>
        <Button className="mt-4" onClick={() => router.back()}>بازگشت</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/orders/list">
            <Button variant="ghost" size="sm">
              <FiArrowRight className="ml-2 w-4 h-4" />
              بازگشت به سفارشات
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">جزئیات سفارش</h1>
            <p className="text-gray-500 mt-1">سفارش #{order.orderNumber}</p>
          </div>
        </div>
        <Button variant="outline" size="sm">
          <FiPrinter className="ml-2 w-4 h-4" />
          چاپ
        </Button>
      </div>

      <OrderDetails order={order} />
    </div>
  );
}