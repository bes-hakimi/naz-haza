// src/app/admin/products/add/data/product.data.ts
import { ProductCategory, ProductTag, ProductFormData } from '@/src/types/admin/product/add';

export const categoriesData: ProductCategory[] = [
  { id: '1', name: 'الکترونیک' },
  { id: '2', name: 'کالای دیجیتال', parentId: '1' },
  { id: '3', name: 'لپ‌تاپ', parentId: '2' },
  { id: '4', name: 'موبایل', parentId: '2' },
  { id: '5', name: 'مد و پوشاک' },
  { id: '6', name: 'مردانه', parentId: '5' },
  { id: '7', name: 'زنانه', parentId: '5' },
  { id: '8', name: 'خانه و آشپزخانه' },
  { id: '9', name: 'کتاب و لوازم تحریر' },
];

export const tagsData: ProductTag[] = [
  { id: '1', name: 'جدید' },
  { id: '2', name: 'پرفروش' },
  { id: '3', name: 'تخفیف ویژه' },
  { id: '4', name: 'لوکس' },
  { id: '5', name: 'اقتصادی' },
  { id: '6', name: 'گارانتی دار' },
  { id: '7', name: 'ارسال رایگان' },
];

export const brandsData: { id: string; name: string }[] = [
  { id: '1', name: 'اپل' },
  { id: '2', name: 'سامسونگ' },
  { id: '3', name: 'شیائومی' },
  { id: '4', name: 'نایکی' },
  { id: '5', name: 'آدیداس' },
  { id: '6', name: 'بوش' },
];

export const initialProductData: ProductFormData = {
  title: '',
  description: '',
  shortDescription: '',
  price: 0,
  comparePrice: undefined,
  costPrice: undefined,
  sku: '',
  stock: 0,
  allowBackorder: false,
  categories: [],
  tags: [],
  brand: undefined,
  status: 'draft',
  featured: false,
  images: [],
  hasVariants: false,
  variants: [],
  specifications: [],
  seo: {
    metaTitle: '',
    metaDescription: '',
    metaKeywords: [],
    slug: '',
    ogImage: undefined,
  },
  weight: undefined,
  dimensions: undefined,
};