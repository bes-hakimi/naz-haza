
'use client';

import { useParams } from 'next/navigation';
import CategoryForm from '../../add/components/CategoryForm';
import { categoriesData, getParentCategories } from '@/src/data/admin/categories/categories';

export default function EditCategoryPage() {
  const { id } = useParams();
  const category = categoriesData.find(cat => cat.id === id);
  const parentOptions = getParentCategories(id as string);

  if (!category) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">دسته‌بندی مورد نظر یافت نشد</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">ویرایش دسته‌بندی</h1>
        <p className="text-gray-500 mt-1">در حال ویرایش: {category.name}</p>
      </div>

      <CategoryForm
        initialData={category}
        isEdit={true}
        parentOptions={parentOptions}
      />
    </div>
  );
}