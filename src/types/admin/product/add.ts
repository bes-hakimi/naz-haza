import { UploadedFile } from '@/src/components/ui/FileUpload/types';

export interface ProductImage {
  id: string;
  url: string;
  file?: File;
  isMain: boolean;
  order: number;
}

export interface ProductVariant {
  id: string;
  name: string;
  sku: string;
  price: number;
  comparePrice?: number;
  stock: number;
  attributes: Record<string, string>;
}

export interface ProductSpecification {
  id: string;
  name: string;
  value: string;
}

export interface ProductSEO {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  slug: string;
  ogImage?: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  parentId?: string;
}

export interface ProductTag {
  id: string;
  name: string;
}

export interface ProductFormData {
  // اطلاعات پایه
  title: string;
  description: string;
  shortDescription: string;
  
  // قیمت و موجودی
  price: number;
  comparePrice?: number;
  costPrice?: number;
  sku: string;
  stock: number;
  allowBackorder: boolean;
  
  // دسته‌بندی و برچسب‌ها
  categories: string[];
  tags: string[];
  brand?: string;
  
  // وضعیت
  status: 'draft' | 'published' | 'archived';
  featured: boolean;
  
  // تصاویر
  images: UploadedFile[];
  
  // تنوع‌ها
  hasVariants: boolean;
  variants: ProductVariant[];
  
  // مشخصات
  specifications: ProductSpecification[];
  
  // سئو
  seo: ProductSEO;
  
  // اطلاعات اضافی
  weight?: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
}

export type ProductStatus = 'draft' | 'published' | 'archived';

export const productStatusConfig: Record<ProductStatus, { label: string; color: string; bgColor: string }> = {
  draft: { label: 'پیش‌نویس', color: 'text-gray-600', bgColor: 'bg-gray-100' },
  published: { label: 'منتشر شده', color: 'text-success-600', bgColor: 'bg-success-50' },
  archived: { label: 'بایگانی شده', color: 'text-error-600', bgColor: 'bg-error-50' },
};

export interface ValidationError {
  field: string;
  message: string;
}