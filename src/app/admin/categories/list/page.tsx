// src/app/admin/categories/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiPlus, FiTag } from 'react-icons/fi';
import CategoryTable from './components/CategoryTable';
import Button from '@/src/components/ui/Button';
import PageHeader from '@/src/components/admin/page-header/PageHeader';
import StatsCards from '@/src/components/admin/stats/StatsCards';
import { categoriesData } from '@/src/data/admin/categories/categories';
import type { Category } from '@/src/types/admin/categories/category';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(categoriesData);

  const handleDelete = (id: string) => {
    // بررسی وجود زیردسته
    const hasSubCategories = categories.some(cat => cat.parentId === id);
    if (hasSubCategories) {
      alert('ابتدا زیردسته‌های این دسته‌بندی را حذف کنید');
      return;
    }
    
    if (confirm('آیا از حذف این دسته‌بندی مطمئن هستید؟')) {
      setCategories(categories.filter(cat => cat.id !== id));
    }
  };

  const handleStatusChange = (id: string, status: 'active' | 'inactive') => {
    setCategories(categories.map(cat =>
      cat.id === id ? { ...cat, status } : cat
    ));
  };

  // آمار
  const totalCategories = categories.length;
  const activeCategories = categories.filter(c => c.status === 'active').length;
  const inactiveCategories = categories.filter(c => c.status === 'inactive').length;
  const mainCategories = categories.filter(c => !c.parentId).length;
  const subCategories = categories.filter(c => c.parentId).length;

  const statsCards = [
    { label: 'کل دسته‌بندی‌ها', value: totalCategories },
    { label: 'دسته‌های اصلی', value: mainCategories, color: 'primary' as const },
    { label: 'زیردسته‌ها', value: subCategories, color: 'info' as const },
    { label: 'فعال', value: activeCategories, color: 'success' as const },
  ];

  return (
    <div className="space-y-6" dir="rtl">
      {/* PageHeader */}
      <PageHeader
        title="دسته‌بندی‌ها"
        description="مدیریت دسته‌بندی‌های محصولات"
        icon={<FiTag className="w-5 h-5" />}
        breadcrumbs={[
          { label: 'داشبورد', href: '/admin/dashboard' },
          { label: 'دسته‌بندی‌ها' }
        ]}
        actions={
          <Link href="/admin/categories/add">
            <Button variant="primary" size="sm">
              <FiPlus className="ml-2 w-4 h-4" />
              دسته‌بندی جدید
            </Button>
          </Link>
        }
      />

      {/* Stats Cards */}
      <StatsCards cards={statsCards} />

      {/* جدول دسته‌بندی‌ها */}
      <CategoryTable
        categories={categories}
        onDelete={handleDelete}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
}