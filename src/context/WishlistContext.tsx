// src/context/WishlistContext.tsx
"use client";

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { Items } from "@/src/types/product";

interface WishlistContextType {
  items: Items[];
  addToWishlist: (item: Items) => void;
  removeFromWishlist: (id: string) => void;
  toggleWishlist: (item: Items) => void;
  isInWishlist: (id: string) => boolean;
  count: number;
}

const WishlistContext = createContext<WishlistContextType | null>(null);
const STORAGE_KEY = "gull-yakh-wishlist";

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<Items[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setItems(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addToWishlist = (item: Items) => {
    setItems((prev) => (prev.find((x) => x.id === item.id) ? prev : [...prev, item]));
  };

  const removeFromWishlist = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleWishlist = (item: Items) => {
    setItems((prev) =>
      prev.find((x) => x.id === item.id)
        ? prev.filter((x) => x.id !== item.id)
        : [...prev, item]
    );
  };

  const isInWishlist = (id: string) => items.some((item) => item.id === id);
  const count = useMemo(() => items.length, [items]);

  return (
    <WishlistContext.Provider
      value={{ items, addToWishlist, removeFromWishlist, toggleWishlist, isInWishlist, count }}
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
