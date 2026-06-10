// src/app/not-found.tsx
'use client';

import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import Button from '@/src/components/ui/Button';
import { useRouter } from 'next/navigation';

export default function PageNotFound() {
  const router = useRouter();
  const goBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      dir="rtl"
    >
      <div className="text-center max-w-md">

        {/* شماره خطا */}
        <h1 className="text-7xl font-bold mb-2 text-primary-500">
          404
        </h1>

        {/* عنوان */}
        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          صفحه پیدا نشد!
        </h2>

        {/* توضیحات */}
        <p className="text-gray-500 mb-8">
          متأسفیم، صفحه‌ای که به دنبال آن هستید وجود ندارد یا حذف شده است.
        </p>

        
          <Link href="/">
            <Button variant="primary" className='gap-2' size="md" leftIcon={<FiArrowRight className="w-4 h-4" />}>
              بازگشت به صفحه اصلی
            </Button>
          </Link>
          
      

        {/* فوتر */}
        <p className="mt-8 text-xs text-gray-400">
          ناز هازا | همه حقوق محفوظ است
        </p>
      </div>
    </div>
  );
}