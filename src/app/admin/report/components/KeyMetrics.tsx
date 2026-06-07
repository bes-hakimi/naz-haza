'use client';

import { ReportSummary } from '@/src/types/admin/report/report';

interface KeyMetricsProps {
  summary: ReportSummary;
  formatCurrency: (amount: number) => string;
}

export default function KeyMetrics({ summary, formatCurrency }: KeyMetricsProps) {
  const metrics = [
    {
      label: 'نرخ تبدیل',
      value: `${summary.conversionRate}%`,
    },
    {
      label: 'تعداد محصولات',
      value: summary.totalProducts.toLocaleString('fa-IR'),
    },
    {
      label: 'میانگین ارزش سفارش',
      value: formatCurrency(summary.averageOrderValue),
    },
    {
      label: 'ارزش طول عمر مشتری',
      value: formatCurrency(285),
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6" dir="rtl">

      {/* Title */}
      <h3 className="text-lg font-bold text-gray-800 mb-4">
        شاخص‌های کلیدی
      </h3>

      {/* Metrics */}
      <div className="space-y-4">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className={`flex justify-between items-center pb-3 ${
              index !== metrics.length - 1
                ? 'border-b border-gray-100'
                : ''
            }`}
          >
            <span className="text-gray-600">
              {metric.label}
            </span>

            <span className="text-xl font-bold text-gray-800">
              {metric.value}
            </span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex justify-between text-sm text-gray-500">
          <span>تاریخ تولید گزارش:</span>
          <span>
            {new Date().toLocaleDateString('fa-IR')}
          </span>
        </div>
      </div>
    </div>
  );
}