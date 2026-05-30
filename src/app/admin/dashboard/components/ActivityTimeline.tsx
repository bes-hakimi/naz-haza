// src/app/admin/dashboard/components/ActivityTimeline.tsx
'use client';

import { ActivityItem } from '@/src/types/admin/dashboard';
import { FiShoppingCart, FiUserPlus, FiPackage, FiStar, FiCreditCard } from 'react-icons/fi';

interface ActivityTimelineProps {
  activities: ActivityItem[];
}

export default function ActivityTimeline({ activities }: ActivityTimelineProps) {
  const getActivityIcon = (type: ActivityItem['type']) => {
    switch (type) {
      case 'order':
        return <FiShoppingCart className="w-4 h-4 text-primary-500" />;
      case 'user':
        return <FiUserPlus className="w-4 h-4 text-success-500" />;
      case 'product':
        return <FiPackage className="w-4 h-4 text-secondary-500" />;
      case 'review':
        return <FiStar className="w-4 h-4 text-yellow-500" />;
      case 'payment':
        return <FiCreditCard className="w-4 h-4 text-link-500" />;
    }
  };

  const getActivityBg = (type: ActivityItem['type']) => {
    switch (type) {
      case 'order':
        return 'bg-primary-50';
      case 'user':
        return 'bg-success-50';
      case 'product':
        return 'bg-secondary-50';
      case 'review':
        return 'bg-yellow-50';
      case 'payment':
        return 'bg-link-50';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-800">فعالیت‌های اخیر</h3>
        <span className="text-xs text-gray-400">آخرین ۲۴ ساعت</span>
      </div>
      
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div
            key={activity.id}
            className={`flex items-start gap-3 p-3 rounded-lg transition-all duration-200 ${
              !activity.isRead ? 'bg-primary-50/30' : 'hover:bg-gray-50'
            }`}
          >
            <div className={`p-2 rounded-lg ${getActivityBg(activity.type)}`}>
              {getActivityIcon(activity.type)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-800">{activity.title}</p>
                <span className="text-xs text-gray-400">{activity.time}</span>
              </div>
              <p className="text-xs text-gray-500 mt-1 line-clamp-2">{activity.description}</p>
            </div>
            
            {!activity.isRead && (
              <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
            )}
          </div>
        ))}
      </div>
      
      <button className="w-full mt-4 py-2 text-center text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors">
        مشاهده همه فعالیت‌ها
      </button>
    </div>
  );
}