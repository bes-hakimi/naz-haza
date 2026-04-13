// src/components/floating/FloatingWishlistButton.tsx
"use client";

import { Heart } from "lucide-react";
import { useTranslations } from "next-intl";
import FloatingActionDock from "./FloatingActionDock";
import { useWishlist } from "@/src/context/WishlistContext";

const FloatingWishlistButton = () => {
  const { count } = useWishlist();
  const t = useTranslations("floating");

  return (
    <FloatingActionDock
      href="/wishlist"
      icon={<Heart className="h-7 w-7" strokeWidth={2.2} />}
      count={count}
      accentClassName="from-fuchsia-600 via-pink-500 to-rose-400"
      className="top-[calc(50%+5.5rem)]"
    />
  );
};

export default FloatingWishlistButton;
