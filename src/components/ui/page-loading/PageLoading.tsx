// src/components/ui/PageLoading.tsx
'use client';

import { FiLoader } from 'react-icons/fi';

export default function PageLoading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">
      
      <div className="text-3xl font-bold text-primary-500 mb-8">
       ناز هازا
      </div>
      
   
      <div className="relative">
        <div className="w-16 h-16 border-4 border-primary-100 rounded-full" />
        <div className="absolute top-0 left-0 w-16 h-16 border-4 border-primary-500 rounded-full animate-spin border-t-transparent" />
        <FiLoader className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-primary-500 animate-pulse" />
      </div>
      
  
      <p className="mt-6 text-gray-500 text-sm animate-pulse">
        در حال بارگذاری...
      </p>
    </div>
  );
}