// src/app/admin/orders/list/page.tsx
'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { FiShoppingBag } from 'react-icons/fi';
import OrdersTable from '../components/OrdersTable';
import PageHeader from '@/src/components/admin/page-header/PageHeader';
import StatsCards from './components/StatsCards';
import OrderFilters from './components/OrderFilters';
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

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('');
    setPaymentFilter('');
  };

  // داده‌های کارت‌های آمار
  const statsCards = [
    { label: 'کل سفارشات', value: orderSummary.totalOrders },
    { label: 'مجموع فروش', value: formatCurrency(orderSummary.totalRevenue), color: 'success' },
    { label: 'در انتظار', value: orderSummary.pendingOrders, color: 'warning' },
    { label: 'تکمیل شده', value: orderSummary.completedOrders, color: 'success' },
    { label: 'میانگین سفارش', value: formatCurrency(orderSummary.averageOrderValue), color: 'primary', prefix: '$' },
  ];

  return (
    <div className="space-y-6" dir="rtl">
      {/* PageHeader */}
      <PageHeader
        title="سفارشات"
        description="مدیریت سفارشات مشتریان"
        icon={<FiShoppingBag className="w-5 h-5" />}
        breadcrumbs={[
          { label: 'داشبورد', href: '/admin/dashboard' },
          { label: 'سفارشات' }
        ]}
      />

      {/* کارت‌های آمار */}
      <StatsCards cards={statsCards} />

      {/* فیلترها */}
      <OrderFilters
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        paymentFilter={paymentFilter}
        onPaymentChange={setPaymentFilter}
        statusOptions={statusOptions}
        paymentOptions={paymentMethodOptions}
        onClearFilters={clearFilters}
      />

      {/* جدول سفارشات */}
      <OrdersTable
        orders={filteredOrders}
        onRowClick={(order) => router.push(`/admin/orders/${order.id}/details`)}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
}