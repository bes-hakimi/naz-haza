// src/app/admin/dashboard/page.tsx
'use client';

import StatsCard from './components/StatsCard';
import RecentOrders from './components/RecentOrders';
import TopProducts from './components/TopProducts';
import ActivityTimeline from './components/ActivityTimeline';
import {
  statsCardsData,
  recentOrdersData,
  topProductsData,
  activityData,
} from '@/src/data/admin/dashboard';
import OrdersChart from './components/OrdersChart';
import VisitorsChart from './components/VisitorsChart';
import SalesChart from './components/SalesChart';
import PageHeader from '@/src/components/admin/page-header/PageHeader';
import DataLoading from '@/src/components/ui/DataLoading';

export default function DashboardPage() {
  return (
    <div className="space-y-4">
     
      {/* Header */}
      <PageHeader
        title="داشبورد مدیریت"
        description="به پنل مدیریت خوش آمدید"
      />

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {statsCardsData.map((stat) => (
          <StatsCard key={stat.id} data={stat} />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <OrdersChart />
        <VisitorsChart />
        <SalesChart />
        <TopProducts products={topProductsData} />
      </div>




      {/* Recent Orders and Activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentOrders orders={recentOrdersData} />
        </div>
        <div className="lg:col-span-1">
          <ActivityTimeline activities={activityData} />
        </div>
      </div>
    </div>
  );
}