// src/app/[locale]/cart/components/CartPageContent.tsx
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useCart } from "@/src/context/CartContext";
import CartEmpty from "./CartEmpty";
import CartItemCard from "./CartItemCard";
import CartSummary from "./CartSummary";

const CartPageContent = () => {
  const t = useTranslations("cart");
  const {
    items,
    itemCount,
    totalPrice,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
  } = useCart();

  const [isPurchasing, setIsPurchasing] = useState(false);
  const [purchaseMessage, setPurchaseMessage] = useState("");

  const handlePurchase = async () => {
    if (!items.length) return;

    setIsPurchasing(true);
    setPurchaseMessage("");

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setPurchaseMessage(t("success"));
    clearCart();
    setIsPurchasing(false);
  };

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-7xl md:px-4 md:py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="mt-20">
          <h1 className="text-xl md:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-gray-300 sm:text-5xl">
            {t("title")}
          </h1>
          <p className="md:mt-3 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base">
            {t("description")}
          </p>
        </div>

        {purchaseMessage ? (
          <div className="mt-3 md:mt-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:text-green-400">
            {purchaseMessage}
          </div>
        ) : null}

        <section className="mt-4 md:mt-8">
          {items.length ? (
            <div className="grid gap-4 xl:gap-8 xl:grid-cols-[1.2fr_0.8fr]">
              <div className="grid grid-cols-2 gap-3 xl:gap-0 xl:grid-cols-1 xl:space-y-5">
                {items.map((item) => (
                  <CartItemCard
                   key={`${item.product.id}-${item.variant?.id ?? "default"}`}
                    item={item}
                    onIncrease={() => increaseQty(item.product.id)}
                    onDecrease={() => decreaseQty(item.product.id)}
                    onRemove={() => removeFromCart(item.product.id)}
                  />
                ))}
              </div>

              <CartSummary
                itemCount={itemCount}
                totalPrice={totalPrice}
                onPurchase={handlePurchase}
                onClearCart={clearCart}
                loading={isPurchasing}
              />
            </div>
          ) : (
            <CartEmpty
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

export default CartPageContent;
