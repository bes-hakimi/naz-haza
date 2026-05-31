
'use client';

import { useEffect } from 'react';
import ProductForm from './components/ProductForm';
import { FiChevronRight } from 'react-icons/fi';
import Link from 'next/link';

export default function AddProductPage() {
  useEffect(() => {
    document.title = 'افزودن محصول جدید | پنل مدیریت';
  }, []);

  return (
    <div className="space-y-6">
      {/* مسیر یاب (Breadcrumb) */}
      <div className="flex items-center gap-2 text-sm">
        <Link href="/admin/dashboard" className="text-gray-500 hover:text-primary-600 transition-colors">
          داشبورد
        </Link>
        <FiChevronRight className="w-4 h-4 text-gray-400" />
        <Link href="/admin/products" className="text-gray-500 hover:text-primary-600 transition-colors">
          محصولات
        </Link>
        <FiChevronRight className="w-4 h-4 text-gray-400" />
        <span className="text-gray-800 font-medium">افزودن محصول جدید</span>
      </div>

      {/* هدر */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">افزودن محصول جدید</h1>
        <p className="text-gray-500 mt-1">
          اطلاعات محصول را با دقت وارد کنید. فیلدهای ستاره‌دار الزامی هستند.
        </p>
      </div>

      {/* فرم محصول */}
      <ProductForm />
    </div>
  );
}