
'use client';

import { FiLoader } from 'react-icons/fi';

interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  fullScreen?: boolean;
  type?: 'spinner' | 'dots' | 'pulse';
}

const sizes = {
  sm: { spinner: 'w-5 h-5', text: 'text-sm', dot: 'w-2 h-2' },
  md: { spinner: 'w-8 h-8', text: 'text-base', dot: 'w-3 h-3' },
  lg: { spinner: 'w-12 h-12', text: 'text-lg', dot: 'w-4 h-4' },
};

export default function DataLoading({ size = 'md', text, fullScreen = false, type = 'dots' }: LoadingProps) {
  const sizeConfig = sizes[size];

  // نوع اسپینر
  const SpinnerLoader = () => (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className={`relative ${sizeConfig.spinner}`}>
        <div className={`${sizeConfig.spinner} border-4 border-gray-200 rounded-full animate-spin`} />
        <div className={`${sizeConfig.spinner} border-t-4 border-primary-500 rounded-full absolute top-0 left-0 animate-spin`} />
      </div>
      {text && <p className={`text-gray-500 ${sizeConfig.text}`}>{text}</p>}
    </div>
  );

  // نوع نقطه‌های متحرک
  const DotsLoader = () => (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className="flex gap-2">
        <div className={`${sizeConfig.dot} bg-primary-500 rounded-full animate-bounce`} style={{ animationDelay: '0ms' }} />
        <div className={`${sizeConfig.dot} bg-primary-500 rounded-full animate-bounce`} style={{ animationDelay: '150ms' }} />
        <div className={`${sizeConfig.dot} bg-primary-500 rounded-full animate-bounce`} style={{ animationDelay: '300ms' }} />
      </div>
      {text && <p className={`text-gray-500 ${sizeConfig.text}`}>{text}</p>}
    </div>
  );

  // نوع پالس
  const PulseLoader = () => (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className={`${sizeConfig.spinner} bg-primary-500 rounded-full animate-pulse`} />
      {text && <p className={`text-gray-500 ${sizeConfig.text}`}>{text}</p>}
    </div>
  );

  const getLoader = () => {
    switch (type) {
      case 'dots':
        return <DotsLoader />;
      case 'pulse':
        return <PulseLoader />;
      default:
        return <SpinnerLoader />;
    }
  };

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
        {getLoader()}
      </div>
    );
  }

  return getLoader();
}