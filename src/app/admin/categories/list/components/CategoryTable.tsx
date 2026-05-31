
'use client';

import Link from 'next/link';
import { FiEdit2, FiTrash2, FiEye, FiEyeOff } from 'react-icons/fi';
import { Category } from '@/src/types/admin/categories/category';

interface CategoryTableProps {
  categories: Category[];
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: 'active' | 'inactive') => void;
}

export default function CategoryTable({ categories, onDelete, onStatusChange }: CategoryTableProps) {
  // تابع نمایش سلسله مراتب
  const getLevelClass = (category: Category) => {
    if (category.parentId) {
      const parent = categories.find(c => c.id === category.parentId);
      if (parent?.parentId) return 'mr-16';
      return 'mr-8';
    }
    return '';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-right">
              <th className="px-6 py-3 text-xs font-medium text-gray-500">نام دسته‌بندی</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">شناسه یکتا</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">تعداد محصول</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">وضعیت</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">تاریخ ایجاد</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">عملیات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {categories.map((category) => (
              <tr key={category.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className={`flex items-center gap-2 ${getLevelClass(category)}`}>
                    {category.parentId && <span className="text-gray-400">└─</span>}
                    <span className="text-sm font-medium text-gray-800">{category.name}</span>
                  </div>
                  {category.description && (
                    <p className="text-xs text-gray-400 mt-1">{category.description}</p>
                  )}
                </td>
                <td className="px-6 py-4">
                  <code className="text-xs text-gray-500">{category.slug}</code>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-600">{category.productCount || 0}</span>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => onStatusChange(category.id, category.status === 'active' ? 'inactive' : 'active')}
                    className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-lg ${
                      category.status === 'active'
                        ? 'bg-success-50 text-success-600'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {category.status === 'active' ? (
                      <><FiEye className="w-3 h-3" /> فعال</>
                    ) : (
                      <><FiEyeOff className="w-3 h-3" /> غیرفعال</>
                    )}
                  </button>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-500">{category.createdAt}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/categories/edit/${category.id}`}
                      className="p-1.5 text-gray-400 hover:text-primary-600 transition-colors"
                    >
                      <FiEdit2 className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => onDelete(category.id)}
                      className="p-1.5 text-gray-400 hover:text-error-600 transition-colors"
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}