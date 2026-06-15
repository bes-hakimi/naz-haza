"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { WishlistItem } from "@/src/types/wishlist";

interface WishlistContextType {
  items: WishlistItem[];

  addToWishlist: (item: WishlistItem) => void;

  removeFromWishlist: (key: string) => void;

  toggleWishlist: (item: WishlistItem) => void;

  isInWishlist: (productId: string, variantId?: string) => boolean;

  count: number;
}

const WishlistContext = createContext<WishlistContextType | null>(null);

const STORAGE_KEY = "gull-yakh-wishlist";

/**
 * unique key = product + variant
 */
const getKey = (productId: string, variantId?: string) =>
  `${productId}-${variantId ?? "default"}`;

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<WishlistItem[]>([]);

  // load
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setItems(JSON.parse(stored));
  }, []);

  // save
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addToWishlist = (item: WishlistItem) => {
    setItems((prev) => {
      const exists = prev.some(
        (x) =>
          getKey(x.product.id, x.variant?.id) ===
          getKey(item.product.id, item.variant?.id)
      );

      if (exists) return prev;

      return [...prev, item];
    });
  };

  const removeFromWishlist = (key: string) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          getKey(item.product.id, item.variant?.id) !== key
      )
    );
  };

  const toggleWishlist = (item: WishlistItem) => {
    const key = getKey(item.product.id, item.variant?.id);

    setItems((prev) =>
      prev.some(
        (x) =>
          getKey(x.product.id, x.variant?.id) === key
      )
        ? prev.filter(
            (x) =>
              getKey(x.product.id, x.variant?.id) !== key
          )
        : [...prev, item]
    );
  };

  const isInWishlist = (productId: string, variantId?: string) => {
    return items.some(
      (item) =>
        getKey(item.product.id, item.variant?.id) ===
        getKey(productId, variantId)
    );
  };

  const count = useMemo(() => items.length, [items]);

  return (
    <WishlistContext.Provider
      value={{
        items,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        count,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error("useWishlist must be used inside WishlistProvider");
  }

  return context;
};