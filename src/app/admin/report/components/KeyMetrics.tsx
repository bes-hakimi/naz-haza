// src/app/admin/reports/components/KeyMetrics.tsx
'use client';

import { ReportSummary } from '@/src/types/admin/report/report';

interface KeyMetricsProps {
  summary: ReportSummary;
  formatCurrency: (amount: number) => string;
}

export default function KeyMetrics({ summary, formatCurrency }: KeyMetricsProps) {
  const metrics = [
    { label: 'Conversion Rate', value: `${summary.conversionRate}%` },
    { label: 'Total Products', value: summary.totalProducts.toString() },
    { label: 'Average Order Value', value: formatCurrency(summary.averageOrderValue) },
    { label: 'Customer Lifetime Value', value: formatCurrency(285) },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4">Key Metrics</h3>
      <div className="space-y-4">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className={`flex justify-between items-center pb-3 ${index !== metrics.length - 1 ? 'border-b border-gray-100' : ''}`}
          >
            <span className="text-gray-600">{metric.label}</span>
            <span className="text-xl font-bold text-gray-800">{metric.value}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex justify-between text-sm text-gray-500">
          <span>Report generated on:</span>
          <span>{new Date().toLocaleDateString('en-US')}</span>
        </div>
      </div>
    </div>
  );
}