// src/app/[locale]/cart/components/CartSummary.tsx
"use client";

import Button from "@/src/components/ui/Button";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/src/types/locale";
import { formatPrice } from "@/src/utils/formatPrice";

interface CartSummaryProps {
  itemCount: number;
  totalPrice: number;
  onPurchase: () => void;
  onClearCart: () => void;
  loading?: boolean;
}

const CartSummary = ({
  itemCount,
  totalPrice,
  onPurchase,
  onClearCart,
  loading = false,
}: CartSummaryProps) => {
  const locale = useLocale() as Locale;
  const t = useTranslations("cart");

  return (
    <aside className="rounded-lg bg-white dark:bg-gray-800 p-3 md:p-6 md:shadow-xl ring-1 ring-black/7 h-fit">
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-gray-300">{t("summary.title")}</h2>

      <div className="mt-3 md:mt-6 space-y-2 md:space-y-4">
        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300">
          <span>{t("summary.items")}</span>
          <span>{itemCount}</span>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300">
          <span>{t("summary.delivery")}</span>
          <span>{t("summary.free")}</span>
        </div>

        <div className="border-t border-gray-200 pt-4">
          <div className="flex items-center justify-between">
            <span className="text-base font-semibold text-gray-900 dark:text-gray-300">
              {t("summary.total")}
            </span>
            <span className="text-xl font-extrabold text-primary-600">
              {formatPrice(totalPrice, locale)}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <Button fullWidth onClick={onPurchase} loading={loading}>
          {t("summary.purchase")}
        </Button>

        <Button fullWidth variant="outline" onClick={onClearCart} className="disabled={itemCount === 0} dark:text-gray-300 dark:hover:bg-gray-700">
          {t("summary.clearCart")}
        </Button>
      </div>
    </aside>
  );
};

export default CartSummary;
