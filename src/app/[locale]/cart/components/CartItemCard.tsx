// src/app/[locale]/cart/components/CartItemCard.tsx
"use client";

import Image from "next/image";
import { Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { CartItem } from "@/src/types/cart";
import type { Locale } from "@/src/types/locale";
import { formatPrice } from "@/src/utils/formatPrice";
import QuantityControl from "@/src/components/ui/QuantityControl";

interface CartItemCardProps {
  item: CartItem;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

const CartItemCard = ({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}: CartItemCardProps) => {
  const locale = useLocale() as Locale;
  const t = useTranslations("cart");

  return (
    <div className="flex flex-col gap-2 md:gap-4 rounded-lg md:rounded-xl bg-white dark:bg-gray-800 md:p-4 ring-1 ring-black/7 sm:flex-row h-fit">
      <div className="relative h-36 w-full overflow-hidden rounded-t-lg md:rounded-t-xl sm:w-40">
        <Image
          src={
            item.variant?.image ||
            item.product.thumbnail
          }
          alt={item.product.name[locale]}
          fill
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 px-2 pb-2">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-base md:text-xl font-bold text-gray-900 dark:text-gray-300">
              {item.product.name[locale]}
            </h3>
            <p className="mt-1 line-clamp-2 text-sm text-gray-500 dark:text-gray-400">
              {item.product.description[locale]}
            </p>
          </div>

          <button
            type="button"
            onClick={onRemove}
            className="text-gray-400 transition hover:text-red-500"
            aria-label={t("remove")}
          >
            <Trash2 size={18} />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <QuantityControl
            quantity={item.quantity}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
          />

          <div className="text-right">
            <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400">{t("subtotal")}</p>
            <p className="text-xs md:text-lg font-bold text-primary-600 text-center">
              (item.variant?.price ?? item.product.basePrice) *
              item.quantity
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItemCard;
