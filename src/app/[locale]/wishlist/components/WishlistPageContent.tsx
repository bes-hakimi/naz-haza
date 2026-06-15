// src/app/[locale]/wishlist/components/WishlistPageContent.tsx
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useCart } from "@/src/context/CartContext";
import { useWishlist } from "@/src/context/WishlistContext";
import WishlistEmpty from "./WishlistEmpty";
import WishlistItemCard from "./WishlistItemCard";

const WishlistPageContent = () => {
  const t = useTranslations("wishlist");
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart, clearCart } = useCart();
  const [message, setMessage] = useState("");

  const handleAddToCart = (item: (typeof items)[number]) => {
    addToCart(item);
    setMessage(t("messages.addedToCart"));
  };

  const handleBuyNow = (item: (typeof items)[number]) => {
    clearCart();
    addToCart(item);
    setMessage(t("messages.buyNow"));
  };

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-7xl py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="mt-20">
          <h1 className="text-xl xl:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-gray-300">
            {t("title")}
          </h1>
          <p className="mt-2 md:mt-3 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base">
            {t("description")}
          </p>
        </div>

        {message ? (
          <div className="mt-3 md:mt-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:text-green-400">
            {message}
          </div>
        ) : null}

        <section className="mt-4 md:mt-8">
          {items.length ? (
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 md:gap-6">
              {items.map((item) => (
                <WishlistItemCard
                  key={`${item.product.id}-${item.variant?.id ?? "default"}`}
                  item={item}
                  onRemove={() => removeFromWishlist(item.product.id)}
                  onAddToCart={() => handleAddToCart(item)}
                  onBuyNow={() => handleBuyNow(item)}
                />
              ))}
            </div>
          ) : (
            <WishlistEmpty
              title={t("empty.title")}
              description={t("empty.description")}
              buttonLabel={t("empty.button")}
            />
          )}
        </section>
      </div>
    </main>
  );
};

export default WishlistPageContent;
