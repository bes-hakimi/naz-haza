
import { Category } from '@/src/types/admin/categories/category';

export const categoriesData: Category[] = [
  {
    id: '1',
    name: 'الکترونیک',
    slug: 'electronics',
    description: 'محصولات الکترونیکی و دیجیتال',
    order: 1,
    status: 'active',
    createdAt: '۱۴۰۳/۰۸/۰۱',
    productCount: 45,
  },
  {
    id: '2',
    name: 'کالای دیجیتال',
    slug: 'digital',
    description: 'کالاهای دیجیتال و کامپیوتری',
    parentId: '1',
    order: 2,
    status: 'active',
    createdAt: '۱۴۰۳/۰۸/۰۱',
    productCount: 28,
  },
  {
    id: '3',
    name: 'لپ‌تاپ',
    slug: 'laptops',
    parentId: '2',
    order: 3,
    status: 'active',
    createdAt: '۱۴۰۳/۰۸/۰۱',
    productCount: 15,
  },
  {
    id: '4',
    name: 'مد و پوشاک',
    slug: 'fashion',
    description: 'پوشاک و اکسسوری',
    order: 4,
    status: 'active',
    createdAt: '۱۴۰۳/۰۸/۰۱',
    productCount: 67,
  },
  {
    id: '5',
    name: 'خانه و آشپزخانه',
    slug: 'home-kitchen',
    description: 'لوازم خانه و آشپزخانه',
    order: 5,
    status: 'inactive',
    createdAt: '۱۴۰۳/۰۸/۰۱',
    productCount: 23,
  },
];

export const getParentCategories = (currentId?: string) => {
  return categoriesData
    .filter(cat => cat.id !== currentId && !cat.parentId)
    .map(cat => ({ label: cat.name, value: cat.id }));
};