// src/types/cart.ts
import { Items } from "@/src/types/item";

export interface CartItem extends Items {
  quantity: number;
}
