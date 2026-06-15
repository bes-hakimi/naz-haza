import { Product, ProductVariant } from "@/src/types/product";

export interface CartItem {
  product: Product;
  variant?: ProductVariant;
  quantity: number;
}