// src/app/admin/dashboard/components/ChartSection.tsx
'use client';

import { useState } from 'react';
import { ChartData } from '@/src/types/admin/dashboard';
import Button from '@/src/components/ui/Button';

interface ChartSectionProps {
  data: ChartData[];
}

type ChartType = 'sales' | 'orders' | 'visitors';

export default function ChartSection({ data }: ChartSectionProps) {
  const [activeChart, setActiveChart] = useState<ChartType>('sales');
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  const getMaxValue = () => {
    switch (activeChart) {
      case 'sales':
        return Math.max(...data.map(d => d.sales));
      case 'orders':
        return Math.max(...data.map(d => d.orders));
      case 'visitors':
        return Math.max(...data.map(d => d.visitors));
    }
  };

  const getCurrentValue = (item: ChartData) => {
    switch (activeChart) {
      case 'sales':
        return item.sales;
      case 'orders':
        return item.orders;
      case 'visitors':
        return item.visitors;
    }
  };

  const getChartColor = () => {
    switch (activeChart) {
      case 'sales':
        return 'bg-primary-500';
      case 'orders':
        return 'bg-secondary-500';
      case 'visitors':
        return 'bg-success-500';
    }
  };

  const getChartLabel = () => {
    switch (activeChart) {
      case 'sales':
        return 'فروش (تومان)';
      case 'orders':
        return 'تعداد سفارشات';
      case 'visitors':
        return 'بازدیدکنندگان';
    }
  };

  const formatValue = (value: number) => {
    if (activeChart === 'sales') {
      return (value / 1000000).toFixed(1) + 'M';
    }
    return value.toString();
  };

  const maxValue = getMaxValue();

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-800">آمار فروش</h3>
        <div className="flex gap-2">
          <Button
            variant={activeChart === 'sales' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setActiveChart('sales')}
          >
            فروش
          </Button>
          <Button
            variant={activeChart === 'orders' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setActiveChart('orders')}
          >
            سفارشات
          </Button>
          <Button
            variant={activeChart === 'visitors' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setActiveChart('visitors')}
          >
            بازدیدها
          </Button>
        </div>
      </div>

      <div className="relative h-80">
        <div className="absolute left-0 right-0 -top-6 flex justify-between text-xs text-gray-400">
          <span>۰</span>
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
                    className={`absolute bottom-0 w-full rounded-t-lg transition-all duration-300 ${getChartColor()} ${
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
                <span className="text-xs text-gray-500">{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">میانگین {getChartLabel()}</span>
          <span className="font-semibold text-gray-800">
            {formatValue(data.reduce((sum, item) => sum + getCurrentValue(item), 0) / data.length)}
          </span>
        </div>
      </div>
    </div>
  );
}