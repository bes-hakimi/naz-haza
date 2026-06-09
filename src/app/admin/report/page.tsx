'use client';

import { useState, useEffect } from 'react';
import { FiDownload, FiPrinter, FiBarChart2 } from 'react-icons/fi';
import Button from '@/src/components/ui/Button';
import CustomSelect from '@/src/components/ui/CustomSelect';
import PageHeader from '@/src/components/admin/page-header/PageHeader';
import DataLoading from '@/src/components/ui/DataLoading';

import StatsCards from './components/StatsCards';
import SalesChart from './components/SalesChart';
import TopProducts from './components/TopProducts';
import KeyMetrics from './components/KeyMetrics';

import {
  salesData,
  topProducts,
  summary,
  statsCardsData,
} from '@/src/data/admin/report/report';

export default function ReportsPage() {
  const [period, setPeriod] = useState('week');
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    sales: salesData,
    products: topProducts,
    stats: statsCardsData,
  });

  // شبیه‌سازی بارگذاری دیتا
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      // شبیه‌سازی درخواست به API
      await new Promise(resolve => setTimeout(resolve, 1000));
      setData({
        sales: salesData,
        products: topProducts,
        stats: statsCardsData,
      });
      setLoading(false);
    };
    fetchData();
  }, [period]);

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('fa-IR') + ' تومان';
  };

  if (loading) {
    return <DataLoading text="در حال بارگذاری گزارشات..." fullScreen={false} />;
  }

  return (
    <div className="space-y-6" dir="rtl">
      {/* PageHeader */}
      <PageHeader
        title="گزارشات"
        description="بررسی فروش و آمار کلی سیستم"
        icon={<FiBarChart2 className="w-5 h-5" />}
        breadcrumbs={[
          { label: 'داشبورد', href: '/admin/dashboard' },
          { label: 'گزارشات' }
        ]}
        actions={
          <div className="flex items-center gap-2">
            <CustomSelect
              value={period}
              onChange={setPeriod}
              options={[
                { label: 'هفته جاری', value: 'week' },
                { label: 'ماه جاری', value: 'month' },
                { label: 'سال جاری', value: 'year' },
              ]}
              className="w-32"
            />
            <Button variant="outline" size="sm">
              <FiDownload className="ml-2 w-4 h-4" />
              خروجی
            </Button>
            <Button variant="outline" size="sm">
              <FiPrinter className="ml-2 w-4 h-4" />
              چاپ
            </Button>
          </div>
        }
      />

      {/* Stats Cards */}
      <StatsCards
        cards={data.stats}
        formatCurrency={formatCurrency}
      />

      {/* Sales Chart */}
      <SalesChart
        data={data.sales}
        formatCurrency={formatCurrency}
      />

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TopProducts
          products={data.products}
          formatCurrency={formatCurrency}
        />
        <KeyMetrics
          summary={summary}
          formatCurrency={formatCurrency}
        />
      </div>
    </div>
  );
}