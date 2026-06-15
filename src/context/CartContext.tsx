"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { Product, ProductVariant } from "@/src/types/product";
import { CartItem } from "@/src/types/cart";

interface AddToCartPayload {
  product: Product;
  variant?: ProductVariant;
}

interface CartContextType {
  items: CartItem[];

  addToCart: (payload: AddToCartPayload) => void;

  removeFromCart: (key: string) => void;

  increaseQty: (key: string) => void;

  decreaseQty: (key: string) => void;

  clearCart: () => void;

  itemCount: number;

  totalPrice: number;
}

const CartContext = createContext<CartContextType | null>(null);

const STORAGE_KEY = "gull-yakh-cart";

/**
 * unique key = product + variant
 */
const getCartKey = (productId: string, variantId?: string) =>
  `${productId}-${variantId ?? "default"}`;

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  // Load
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setItems(JSON.parse(stored));
    }
  }, []);

  // Save
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  // ADD TO CART
  const addToCart = ({ product, variant }: AddToCartPayload) => {
    const key = getCartKey(product.id, variant?.id);

    setItems((prev) => {
      const existing = prev.find(
        (item) => getCartKey(item.product.id, item.variant?.id) === key
      );

      if (existing) {
        return prev.map((item) =>
          getCartKey(item.product.id, item.variant?.id) === key
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prev,
        {
          product,
          variant,
          quantity: 1,
        },
      ];
    });
  };

  const removeFromCart = (key: string) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          getCartKey(item.product.id, item.variant?.id) !== key
      )
    );
  };

  const increaseQty = (key: string) => {
    setItems((prev) =>
      prev.map((item) =>
        getCartKey(item.product.id, item.variant?.id) === key
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQty = (key: string) => {
    setItems((prev) =>
      prev
        .map((item) =>
          getCartKey(item.product.id, item.variant?.id) === key
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => setItems([]);

  // TOTAL COUNT
  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  // TOTAL PRICE (IMPORTANT: variant-aware)
  const totalPrice = useMemo(
    () =>
      items.reduce((sum, item) => {
        const price =
          item.variant?.price ?? item.product.basePrice;

        return sum + price * item.quantity;
      }, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
        itemCount,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
};