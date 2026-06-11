// src/types/cart.ts
import { Items } from "@/src/types/product";

export interface CartItem extends Items {
  quantity: number;
}
