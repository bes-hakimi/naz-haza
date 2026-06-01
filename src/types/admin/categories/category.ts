

export interface Category {
  id: string;
  name: string;
  image: string;       
  parentId?: string;    
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface CategoryFormData {
  name: string;
  image: string;
  parentId?: string;
  status: 'active' | 'inactive';
}