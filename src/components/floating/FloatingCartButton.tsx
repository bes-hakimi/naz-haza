// src/components/floating/FloatingCartButton.tsx
"use client";

import { ShoppingBag } from "lucide-react";
import { useTranslations } from "next-intl";
import FloatingActionDock from "./FloatingActionDock";
import { useCart } from "@/src/context/CartContext";

const FloatingCartButton = () => {
  const { itemCount } = useCart();
  const t = useTranslations("floating");

  return (
    <FloatingActionDock
      href="/cart"
      icon={<ShoppingBag className="h-7 w-7" strokeWidth={2.2} />}
      count={itemCount}
      accentClassName="from-rose-600 via-red-500 to-orange-400"
    />
  );
};

export default FloatingCartButton;
