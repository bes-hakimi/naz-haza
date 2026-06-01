// src/app/admin/categories/components/CategoryTable.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiEdit2, FiTrash2, FiEye, FiEyeOff } from 'react-icons/fi';
import { Category } from '@/src/types/admin/categories/category';

interface CategoryTableProps {
  categories: Category[];
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: 'active' | 'inactive') => void;
}

export default function CategoryTable({ categories, onDelete, onStatusChange }: CategoryTableProps) {
  // جدا کردن دسته‌های اصلی و فرعی
  const mainCategories = categories.filter(cat => !cat.parentId);
  const getSubCategories = (parentId: string) => categories.filter(cat => cat.parentId === parentId);

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-right">
              <th className="px-6 py-3 text-xs font-medium text-gray-500">عکس</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">نام دسته‌بندی</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">نوع</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">وضعیت</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">عملیات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {mainCategories.map((category) => (
              <React.Fragment key={category.id}>
                {/* دسته اصلی */}
                <tr className="hover:bg-gray-50 transition-colors bg-gray-50/30">
                  <td className="px-6 py-4">
                    <div className="w-12 h-12 relative rounded-lg overflow-hidden border border-gray-200">
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-gray-800">{category.name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-2 py-1 bg-primary-100 text-primary-700 rounded-full">
                      اصلی
                    </span>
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

                {/* زیردسته‌ها */}
                {getSubCategories(category.id).map((subCat) => (
                  <tr key={subCat.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="w-12 h-12 relative rounded-lg overflow-hidden border border-gray-200">
                        <Image
                          src={subCat.image}
                          alt={subCat.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">└─</span>
                        <span className="text-sm text-gray-700">{subCat.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                        فرعی
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => onStatusChange(subCat.id, subCat.status === 'active' ? 'inactive' : 'active')}
                        className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-lg ${
                          subCat.status === 'active'
                            ? 'bg-success-50 text-success-600'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {subCat.status === 'active' ? (
                          <><FiEye className="w-3 h-3" /> فعال</>
                        ) : (
                          <><FiEyeOff className="w-3 h-3" /> غیرفعال</>
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/admin/categories/edit/${subCat.id}`}
                          className="p-1.5 text-gray-400 hover:text-primary-600 transition-colors"
                        >
                          <FiEdit2 className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => onDelete(subCat.id)}
                          className="p-1.5 text-gray-400 hover:text-error-600 transition-colors"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}