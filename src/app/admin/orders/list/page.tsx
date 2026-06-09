// src/app/admin/orders/list/page.tsx
'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { FiSearch, FiShoppingBag } from 'react-icons/fi';
import OrdersTable from '../components/OrdersTable';
import Button from '@/src/components/ui/Button';
import Input from '@/src/components/ui/Input';
import CustomSelect from '@/src/components/ui/CustomSelect';
import PageHeader from '@/src/components/admin/page-header/PageHeader';
import { ordersData, orderSummary, statusOptions, paymentMethodOptions } from '@/src/data/admin/orders/order';
import type { Order } from '@/src/types/admin/orders/order';

export default function OrdersListPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>(ordersData);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('');

  const formatCurrency = (amount: number) => {
    return '$' + amount.toLocaleString('en-US');
  };

  const filteredOrders = useMemo(() => {
    let filtered = [...orders];
    
    if (search) {
      filtered = filtered.filter(o => 
        o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
        o.customerName.includes(search) ||
        o.customerEmail.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    if (statusFilter) {
      filtered = filtered.filter(o => o.status === statusFilter);
    }
    
    if (paymentFilter) {
      filtered = filtered.filter(o => o.paymentMethod === paymentFilter);
    }
    
    return filtered;
  }, [orders, search, statusFilter, paymentFilter]);

  const handleStatusChange = (id: string, newStatus: Order['status']) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* PageHeader شیک */}
      <PageHeader
        title="سفارشات"
        description="مدیریت سفارشات مشتریان"
        breadcrumbs={[
          { label: 'داشبورد', href: '/admin/dashboard' },
          { label: 'سفارشات' }
        ]}
      />

      {/* کارت‌های آمار */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500">کل سفارشات</p>
          <p className="text-2xl font-bold text-gray-800">{orderSummary.totalOrders}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500">مجموع فروش</p>
          <p className="text-2xl font-bold text-success-600">{formatCurrency(orderSummary.totalRevenue)}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500">در انتظار</p>
          <p className="text-2xl font-bold text-yellow-600">{orderSummary.pendingOrders}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500">تکمیل شده</p>
          <p className="text-2xl font-bold text-green-600">{orderSummary.completedOrders}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500">میانگین سفارش</p>
          <p className="text-2xl font-bold text-primary-600">{formatCurrency(orderSummary.averageOrderValue)}</p>
        </div>
      </div>

      {/* فیلترها */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="جستجوی سفارش، مشتری..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pr-10"
            />
          </div>
          <CustomSelect
            value={statusFilter}
            onChange={setStatusFilter}
            options={statusOptions}
            placeholder="همه وضعیت‌ها"
          />
          <CustomSelect
            value={paymentFilter}
            onChange={setPaymentFilter}
            options={paymentMethodOptions}
            placeholder="همه روش‌های پرداخت"
          />
          <Button variant="ghost" onClick={() => { setSearch(''); setStatusFilter(''); setPaymentFilter(''); }}>
            پاک کردن فیلترها
          </Button>
        </div>
      </div>

      {/* جدول سفارشات */}
      <OrdersTable
        orders={filteredOrders}
        onRowClick={(order) => router.push(`/admin/orders/${order.id}/details`)}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
}