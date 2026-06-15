import { Product, ProductVariant } from "@/src/types/product";

export interface WishlistItem {
  product: Product;
  variant?: ProductVariant;
}