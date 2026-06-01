// src/app/admin/categories/data/category.data.ts
import { Category } from '@/src/types/admin/categories/category';

export const categoriesData: Category[] = [
  {
    id: '1',
    name: 'الکترونیک',
    image: 'https://picsum.photos/200/200?random=1',
    status: 'active',
    createdAt: '۱۴۰۳/۰۸/۰۱',
  },
  {
    id: '2',
    name: 'لپ‌تاپ',
    image: 'https://picsum.photos/200/200?random=2',
    parentId: '1',
    status: 'active',
    createdAt: '۱۴۰۳/۰۸/۰۱',
  },
  {
    id: '3',
    name: 'موبایل',
    image: 'https://picsum.photos/200/200?random=3',
    parentId: '1',
    status: 'active',
    createdAt: '۱۴۰۳/۰۸/۰۱',
  },
  {
    id: '4',
    name: 'مد و پوشاک',
    image: 'https://picsum.photos/200/200?random=4',
    status: 'active',
    createdAt: '۱۴۰۳/۰۸/۰۱',
  },
  {
    id: '5',
    name: 'پیراهن مردانه',
    image: 'https://picsum.photos/200/200?random=5',
    parentId: '4',
    status: 'inactive',
    createdAt: '۱۴۰۳/۰۸/۰۱',
  },
];

// گرفتن دسته‌های اصلی برای انتخاب در فرم
export const getMainCategories = () => {
  return categoriesData
    .filter(cat => !cat.parentId)
    .map(cat => ({ label: cat.name, value: cat.id }));
};