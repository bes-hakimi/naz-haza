// src/app/admin/reports/components/SalesChart.tsx
'use client';

import { useState } from 'react';
import { SalesData } from '@/src/types/admin/report/report';
import Button from '@/src/components/ui/Button';

interface SalesChartProps {
  data: SalesData[];
  formatCurrency: (amount: number) => string;
}

export default function SalesChart({ data, formatCurrency }: SalesChartProps) {
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [chartType, setChartType] = useState<'sales' | 'orders'>('sales');

  const maxSales = Math.max(...data.map(d => d.sales));
  const maxOrders = Math.max(...data.map(d => d.orders));
  const maxValue = chartType === 'sales' ? maxSales : maxOrders;

  const getCurrentValue = (item: SalesData) => {
    return chartType === 'sales' ? item.sales : item.orders;
  };

  const getChartLabel = () => {
    return chartType === 'sales' ? 'Sales' : 'Orders';
  };

  const formatValue = (value: number) => {
    if (chartType === 'sales') {
      return formatCurrency(value);
    }
    return value.toString();
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-800">Sales Overview</h3>
        <div className="flex gap-2">
          <Button
            variant={chartType === 'sales' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setChartType('sales')}
          >
            Sales
          </Button>
          <Button
            variant={chartType === 'orders' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setChartType('orders')}
          >
            Orders
          </Button>
        </div>
      </div>

      <div className="relative h-80">
        <div className="absolute left-0 right-0 -top-6 flex justify-between text-xs text-gray-400">
          <span>0</span>
          <span>{formatValue(maxValue)}</span>
        </div>
        
        <div className="flex items-end justify-between h-64 gap-2 pt-6">
          {data.map((item, index) => {
            const currentValue = getCurrentValue(item);
            const height = (currentValue / maxValue) * 100;
            const isHovered = hoveredBar === index;
            
            return (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="relative w-full group"
                  style={{ height: `${height}%`, minHeight: '4px' }}
                  onMouseEnter={() => setHoveredBar(index)}
                  onMouseLeave={() => setHoveredBar(null)}
                >
                  <div
                    className={`absolute bottom-0 w-full rounded-t-lg transition-all duration-300 bg-primary-500 ${
                      isHovered ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                    }`}
                    style={{ height: '100%' }}
                  />
                  
                  {isHovered && (
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
                      {formatValue(currentValue)}
                    </div>
                  )}
                </div>
                <span className="text-xs text-gray-500">{item.date}</span>
              </div>
            );
          })}
        </div>
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Average {getChartLabel()}</span>
          <span className="font-semibold text-gray-800">
            {formatValue(data.reduce((sum, item) => sum + getCurrentValue(item), 0) / data.length)}
          </span>
        </div>
      </div>
    </div>
  );
}