//
export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  comparePrice?: number;
  sku: string;
  stock: number;
  status: 'published' | 'draft' | 'archived';
  categoryId: string;
  categoryName: string;
  image: string;
  createdAt: string;
  salesCount?: number;
}

export interface ProductFormData {
  name: string;
  price: number;
  comparePrice?: number;
  sku: string;
  stock: number;
  status: 'published' | 'draft' | 'archived';
  categoryId: string;
  description: string;
  shortDescription: string;
  images: string[];
}