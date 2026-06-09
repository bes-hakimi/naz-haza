// src/components/ui/EmptyData.tsx
'use client';

import { FiInbox, FiRefreshCw, FiPlus } from 'react-icons/fi';
import Button from './Button';

interface EmptyDataProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  size?: 'sm' | 'md' | 'lg';
}

const sizes = {
  sm: {
    icon: 'w-12 h-12',
    title: 'text-base',
    description: 'text-sm',
  },
  md: {
    icon: 'w-20 h-20',
    title: 'text-xl',
    description: 'text-base',
  },
  lg: {
    icon: 'w-28 h-28',
    title: 'text-2xl',
    description: 'text-lg',
  },
};

export default function EmptyData({
  title = 'داده‌ای وجود ندارد',
  description = 'هیچ رکوردی برای نمایش یافت نشد',
  icon,
  actionLabel,
  onAction,
  size = 'md',
}: EmptyDataProps) {
  const sizeConfig = sizes[size];

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      {/* آیکون */}
      <div className={`${sizeConfig.icon} mx-auto text-gray-300 mb-4`}>
        {icon || <FiInbox className="w-full h-full" />}
      </div>

      {/* عنوان */}
      <h3 className={`font-semibold text-gray-700 ${sizeConfig.title} mb-2`}>
        {title}
      </h3>

      {/* توضیحات */}
      <p className={`text-gray-400 ${sizeConfig.description} mb-6`}>
        {description}
      </p>

      {/* دکمه اقدام */}
      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction} size="sm">
          <FiPlus className="ml-2 w-4 h-4" />
          {actionLabel}
        </Button>
      )}
    </div>
  );
}