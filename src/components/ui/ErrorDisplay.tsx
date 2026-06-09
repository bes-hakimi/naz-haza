// src/components/ui/ErrorDisplay.tsx
'use client';

import { 
  FiAlertCircle, 
  FiWifiOff, 
  FiServer, 
  FiRefreshCw, 
  FiHelpCircle,
  FiLock,
  FiClock
} from 'react-icons/fi';
import Button from './Button';

export type ErrorType = 
  | 'network'      // مشکل اینترنت
  | 'server'       // خطای سرور (500)
  | 'notfound'     // خطای 404
  | 'unauthorized' // خطای 401
  | 'timeout'      // خطای تایم اوت
  | 'unknown';     // خطای ناشناخته

interface ErrorDisplayProps {
  type?: ErrorType;
  title?: string;
  message?: string;
  statusCode?: number;
  onRetry?: () => void;
  onBack?: () => void;
  fullScreen?: boolean;
}

const errorConfig: Record<ErrorType, { defaultTitle: string; defaultMessage: string; icon: React.ReactNode }> = {
  network: {
    defaultTitle: 'مشکل در اتصال به اینترنت',
    defaultMessage: 'لطفاً اتصال اینترنت خود را بررسی کنید و دوباره تلاش نمایید',
    icon: <FiWifiOff className="w-full h-full" />,
  },
  server: {
    defaultTitle: 'خطای سرور',
    defaultMessage: 'متأسفیم، خطایی در سرور رخ داده است. لطفاً چند لحظه دیگر تلاش کنید',
    icon: <FiServer className="w-full h-full" />,
  },
  notfound: {
    defaultTitle: 'صفحه یا منبع یافت نشد',
    defaultMessage: 'منبع درخواستی شما وجود ندارد یا حذف شده است',
    icon: <FiHelpCircle className="w-full h-full" />,
  },
  unauthorized: {
    defaultTitle: 'عدم دسترسی',
    defaultMessage: 'شما مجوز دسترسی به این بخش را ندارید',
    icon: <FiLock className="w-full h-full" />,
  },
  timeout: {
    defaultTitle: 'زمان پاسخگویی به پایان رسید',
    defaultMessage: 'سرور زمان پاسخگویی را از دست داد. لطفاً دوباره تلاش کنید',
    icon: <FiClock className="w-full h-full" />,
  },
  unknown: {
    defaultTitle: 'خطای ناشناخته',
    defaultMessage: 'خطایی رخ داده است. لطفاً دوباره تلاش کنید',
    icon: <FiAlertCircle className="w-full h-full" />,
  },
};

export default function ErrorDisplay({
  type = 'unknown',
  title,
  message,
  statusCode,
  onRetry,
  onBack,
  fullScreen = false,
}: ErrorDisplayProps) {
  const config = errorConfig[type];
  const displayTitle = title || config.defaultTitle;
  const displayMessage = message || config.defaultMessage;

  const Content = () => (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      {/* آیکون */}
      <div className="w-24 h-24 mx-auto text-error-400 mb-6">
        {config.icon}
      </div>

      {/* کد خطا */}
      {statusCode && (
        <div className="mb-2">
          <span className="inline-flex px-3 py-1 text-sm font-bold text-error-600 bg-error-50 rounded-full">
            خطای {statusCode}
          </span>
        </div>
      )}

      {/* عنوان */}
      <h3 className="text-xl font-bold text-gray-800 mb-2">
        {displayTitle}
      </h3>

      {/* پیام */}
      <p className="text-gray-500 mb-6 max-w-md">
        {displayMessage}
      </p>

      {/* دکمه‌ها */}
      <div className="flex gap-3">
        {onRetry && (
          <Button variant="primary" onClick={onRetry} leftIcon={<FiRefreshCw className="w-4 h-4" />}>
            تلاش مجدد
          </Button>
        )}
        {onBack && (
          <Button variant="outline" onClick={onBack}>
            بازگشت
          </Button>
        )}
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
        <Content />
      </div>
    );
  }

  return <Content />;
}