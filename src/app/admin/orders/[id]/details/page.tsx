// src/app/admin/orders/[id]/details/page.tsx
'use client';

import { useParams, useRouter } from 'next/navigation';
import { FiPrinter, FiShoppingBag } from 'react-icons/fi';
import Button from '@/src/components/ui/Button';
import PageHeader from '@/src/components/admin/page-header/PageHeader';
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

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* PageHeader */}
      <PageHeader
        title="جزئیات سفارش"
        description={`سفارش #${order.orderNumber}`}
        icon={<FiShoppingBag className="w-5 h-5" />}
        breadcrumbs={[
          { label: 'داشبورد', href: '/admin/dashboard' },
          { label: 'سفارشات', href: '/admin/orders/list' },
          { label: 'جزئیات سفارش' }
        ]}
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handlePrint}>
              <FiPrinter className="ml-2 w-4 h-4" />
              چاپ
            </Button>
            <Button variant="ghost" size="sm" onClick={() => router.back()}>
              بازگشت به سفارشات
            </Button>
          </div>
        }
      />

      {/* Order Details */}
      <OrderDetails order={order} />
    </div>
  );
}