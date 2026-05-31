
'use client';

import CategoryForm from './components/CategoryForm';
import { getParentCategories } from '@/src/data/admin/categories/categories';

export default function AddCategoryPage() {
  const parentOptions = getParentCategories();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">افزودن دسته‌بندی جدید</h1>
        <p className="text-gray-500 mt-1">اطلاعات دسته‌بندی را وارد کنید</p>
      </div>

      <CategoryForm parentOptions={parentOptions} />
    </div>
  );
}