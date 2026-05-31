
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiPlus } from 'react-icons/fi';
import CategoryTable from './components/CategoryTable';
import { categoriesData } from '@/src/data/admin/categories/categories';
import Button from '@/src/components/ui/Button';

export default function CategoriesPage() {
  const [categories, setCategories] = useState(categoriesData);

  const handleDelete = (id: string) => {
    if (confirm('آیا از حذف این دسته‌بندی مطمئن هستید؟')) {
      setCategories(categories.filter(cat => cat.id !== id));
    }
  };

  const handleStatusChange = (id: string, status: 'active' | 'inactive') => {
    setCategories(categories.map(cat =>
      cat.id === id ? { ...cat, status } : cat
    ));
  };

  return (
    <div className="space-y-6">
      {/* هدر */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">دسته‌بندی‌ها</h1>
          <p className="text-gray-500 mt-1">مدیریت دسته‌بندی‌های محصولات</p>
        </div>
        <Link href="/admin/categories/add">
          <Button variant="primary">
            <FiPlus className="ml-2 w-4 h-4" />
            دسته‌بندی جدید
          </Button>
        </Link>
      </div>

      {/* جدول دسته‌بندی‌ها */}
      <CategoryTable
        categories={categories}
        onDelete={handleDelete}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
}