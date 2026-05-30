// src/app/admin/dashboard/page.tsx
'use client';

import StatsCard from './components/StatsCard';
import RecentOrders from './components/RecentOrders';
import ChartSection from './components/ChartSection';
import TopProducts from './components/TopProducts';
import ActivityTimeline from './components/ActivityTimeline';
import {
  statsCardsData,
  recentOrdersData,
  topProductsData,
  activityData,
  chartData,
} from '@/src/data/admin/dashboard';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800">داشبورد مدیریت</h2>
        <p className="text-gray-500 mt-1">به پنل مدیریت خوش آمدید</p>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statsCardsData.map((stat) => (
          <StatsCard key={stat.id} data={stat} />
        ))}
      </div>

      {/* Chart and Top Products Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartSection data={chartData} />
        </div>
        <div className="lg:col-span-1">
          <TopProducts products={topProductsData} />
        </div>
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