export interface ProductColor {
  id: string;
  name: {
    en: string;
    fa: string;
  };

  code: string;

  image: string;

  gallery?: string[];
}

export interface ProductSize {
  id: string;

  name: string;

  priceAdjustment?: number;
}

export interface ProductWeight {
  id: string;

  label: string;

  value: number;

  unit: "g" | "kg";

  priceAdjustment?: number;
}

export interface ProductVariant {
  id: string;

  colorId?: string;

  sizeId?: string;

  weightId?: string;

  sku: string;

  price: number;

  stock: number;
  regularPrice?: number;
  image?: string;
}

export interface ProductGallery {
  id: string;

  image: string;

  alt?: string;
}

export interface ProductInventory {
  quantity: number;

  trackQuantity: boolean;

  allowBackorder: boolean;
}

export interface Product {
  id: string;

  slug: string;

  name: {
    en: string;
    fa: string;
  };

  description: {
    en: string;
    fa: string;
  };

  shortDescription?: {
    en: string;
    fa: string;
  };

  category: string;

  tags?: string[];

  brand?: string;

  basePrice: number;

  thumbnail: string;

  gallery?: ProductGallery[];

  colors?: ProductColor[];

  sizes?: ProductSize[];

  weights?: ProductWeight[];

  variants?: ProductVariant[];

  inventory?: ProductInventory;

  material?: string;

  stoneType?: string;

  isNew?: boolean;

  isPopular?: boolean;

  createdAt: string;
}

export interface Items {
  id: string;
  name: { en: string; fa: string };
  description: { en: string; fa: string };
  image: string;
  price: number;
  category: string;
  isNew?: boolean;
  isPopular?: boolean;
  tags?: string[];
  sizes?: string[];
  weight?: number; 
  material?: string;
  stoneType?: string;
}