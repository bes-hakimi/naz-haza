

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: string;
  order: number;
  status: 'active' | 'inactive';
  createdAt: string;
  productCount?: number;
}

export interface CategoryFormData {
  name: string;
  slug: string;
  description: string;
  image?: string;
  parentId?: string;
  order: number;
  status: 'active' | 'inactive';
}