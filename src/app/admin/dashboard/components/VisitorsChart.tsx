'use client';

import dynamic from 'next/dynamic';
import { useMemo, useState } from 'react';
import type { ApexOptions } from 'apexcharts';

import { chartData } from '@/src/data/admin/dashboard';
import CustomSelect from '@/src/components/ui/CustomSelect';

const ReactApexChart = dynamic(
  () => import('react-apexcharts'),
  { ssr: false }
);

type Filter = 'day' | 'week' | 'month' | 'year';

const filterOptions = [
  { label: 'روزانه', value: 'day' },
  { label: 'هفته وار', value: 'week' },
  { label: 'ماهانه', value: 'month' },
  { label: 'سالانه', value: 'year' },
];

export default function VisitorsChart() {
  const [filter, setFilter] = useState<Filter>('day');

  const data = chartData;

  const options: ApexOptions = useMemo(
    () => ({
      chart: {
        toolbar: { show: false },
      },
      colors: ['#10b981'],
      stroke: { curve: 'smooth', width: 3 },
      fill: {
        type: 'gradient',
        gradient: {
          opacityFrom: 0.35,
          opacityTo: 0.03,
        },
      },
      dataLabels: { enabled: false },
      legend: { show: false },
      grid: { borderColor: '#f3f4f6' },
      xaxis: {
        categories: data.map(item => item.name),
      },
    }),
    [data]
  );

  return (
    <div className="rounded-lg border border-gray-300 bg-white p-4">

      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-700">
          نمودار بازدیدها
        </h3>

        <div className="w-40">
          <CustomSelect
            value={filter}
             className="md:h-10 text-sm"
            onChange={(val) => setFilter(val as Filter)}
            options={filterOptions}
            placeholder="فیلتر"
          />
        </div>
      </div>

      {/* Chart */}
      <ReactApexChart
        type="area"
        height={280}
        options={options}
        series={[
          {
            name: 'بازدیدها',
            data: data.map(item => item.visitors),
          },
        ]}
      />
    </div>
  );
}