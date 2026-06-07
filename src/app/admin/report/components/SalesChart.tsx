'use client';

import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import type { ApexOptions } from 'apexcharts';

import { SalesData } from '@/src/types/admin/report/report';
import Button from '@/src/components/ui/Button';

const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

interface SalesChartProps {
  data: SalesData[];
  formatCurrency: (amount: number) => string;
}

export default function SalesChart({ data, formatCurrency }: SalesChartProps) {
  const [chartType, setChartType] = useState<'sales' | 'orders'>('sales');

  const series = useMemo(() => [
    {
      name: chartType === 'sales' ? 'فروش' : 'سفارشات',
      data: data.map(item =>
        chartType === 'sales' ? item.sales : item.orders
      ),
    },
  ], [data, chartType]);

  const options: ApexOptions = useMemo(() => ({
    chart: {
      type: 'bar',
      toolbar: { show: false },
      fontFamily: 'inherit',
    },

    plotOptions: {
      bar: {
        borderRadius: 6,
        columnWidth: '45%',
      },
    },

    colors: ['#6366f1'],

    dataLabels: {
      enabled: false,
    },

    grid: {
      borderColor: '#f3f4f6',
    },

    xaxis: {
      categories: data.map(item => item.date),
    },

    tooltip: {
      y: {
        formatter: (value: number) =>
          chartType === 'sales'
            ? formatCurrency(value)
            : value.toLocaleString('fa-IR') + ' عدد',
      },
    },
  }), [data, chartType]);

  const avg =
    data.reduce((sum, item) => {
      return sum + (chartType === 'sales' ? item.sales : item.orders);
    }, 0) / data.length;

  return (
    <div className="bg-white rounded-xl shadow-sm p-6" dir="rtl">

      {/* هدر */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-800">
          نمای کلی فروش
        </h3>

        <div className="flex gap-2">
          <Button
            variant={chartType === 'sales' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setChartType('sales')}
          >
            فروش
          </Button>

          <Button
            variant={chartType === 'orders' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setChartType('orders')}
          >
            سفارشات
          </Button>
        </div>
      </div>

      {/* نمودار */}
      <ReactApexChart
        type="bar"
        height={320}
        options={options}
        series={series}
      />

      {/* فوتر */}
      <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-sm">
        <span className="text-gray-500">
          میانگین {chartType === 'sales' ? 'فروش' : 'سفارشات'}
        </span>

        <span className="font-semibold text-gray-800">
          {chartType === 'sales'
            ? formatCurrency(avg)
            : Math.round(avg).toLocaleString('fa-IR')}
        </span>
      </div>
    </div>
  );
}