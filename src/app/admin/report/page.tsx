// src/app/admin/reports/page.tsx
'use client';

import { useState } from 'react';
import { FiDownload, FiPrinter } from 'react-icons/fi';
import Button from '@/src/components/ui/Button';
import CustomSelect from '@/src/components/ui/CustomSelect';
import StatsCards from './components/StatsCards';
import SalesChart from './components/SalesChart';
import TopProducts from './components/TopProducts';
import KeyMetrics from './components/KeyMetrics';
import { salesData, topProducts, summary, statsCardsData } from '@/src/data/admin/report/report';

export default function ReportsPage() {
  const [period, setPeriod] = useState('week');

  const formatCurrency = (amount: number) => {
    return '$' + amount.toLocaleString('en-US');
  };

  return (
    <div className="space-y-6" dir="ltr">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Reports</h1>
          <p className="text-gray-500 mt-1">Sales and analytics dashboard</p>
        </div>
        <div className="flex items-center gap-3">
          <CustomSelect
            value={period}
            onChange={setPeriod}
            options={[
              { label: 'This Week', value: 'week' },
              { label: 'This Month', value: 'month' },
              { label: 'This Year', value: 'year' },
            ]}
            className="w-36"
          />
          <Button variant="outline" size="sm">
            <FiDownload className="ml-2 w-4 h-4" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <FiPrinter className="ml-2 w-4 h-4" />
            Print
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <StatsCards cards={statsCardsData} formatCurrency={formatCurrency} />

      {/* Sales Chart */}
      <SalesChart data={salesData} formatCurrency={formatCurrency} />

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TopProducts products={topProducts} formatCurrency={formatCurrency} />
        <KeyMetrics summary={summary} formatCurrency={formatCurrency} />
      </div>
    </div>
  );
}