// src/app/admin/dashboard/components/StatsCard.tsx
'use client';

import { StatsCardData } from '@/src/types/admin/dashboard';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

interface StatsCardProps {
  data: StatsCardData;
}

export default function StatsCard({ data }: StatsCardProps) {
  const isPositive = data.changeType === 'increase';

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${data.bgColor}`}>
          <data.icon className={`w-6 h-6 ${data.iconColor}`} />
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500">{data.title}</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">{data.value}</p>
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
        <div className={`flex items-center gap-1 ${isPositive ? 'text-success-600' : 'text-error-600'}`}>
          {isPositive ? <FiTrendingUp className="w-4 h-4" /> : <FiTrendingDown className="w-4 h-4" />}
          <span className="text-sm font-medium">{Math.abs(data.change)}%</span>
        </div>
        <span className="text-xs text-gray-400">نسبت به هفته گذشته</span>
      </div>
    </div>
  );
}