// src/app/admin/product/add/page.tsx
'use client';

import { useEffect } from 'react';
import ProductForm from './components/ProductForm';
import PageHeader from '@/src/components/admin/page-header/PageHeader';


export default function AddProductPage() {
  useEffect(() => {
    document.title = 'افزودن محصول جدید | پنل مدیریت';
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="افزودن محصول جدید"
        description="اطلاعات محصول را وارد کنید"
        breadcrumbs={[
          { label: 'داشبورد', href: '/admin/dashboard' },
          { label: 'محصولات', href: '/admin/product/list' },
          { label: 'افزودن محصول' }
        ]}
      />

      {/* فرم محصول */}
      <ProductForm />
    </div>
  );
}