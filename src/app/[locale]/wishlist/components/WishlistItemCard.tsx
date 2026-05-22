// src/app/[locale]/wishlist/components/WishlistItemCard.tsx
"use client";

import Image from "next/image";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import Button from "@/src/components/ui/Button";
import { Items } from "@/src/types/item";
import type { Locale } from "@/src/types/locale";
import { formatPrice } from "@/src/utils/formatPrice";

interface WishlistItemCardProps {
  item: Items;
  onRemove: () => void;
  onAddToCart: () => void;
  onBuyNow: () => void;
}

const WishlistItemCard = ({
  item,
  onRemove,
  onAddToCart,
  onBuyNow,
}: WishlistItemCardProps) => {
  const locale = useLocale() as Locale;
  const t = useTranslations("wishlist");
  const router = useRouter();

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-xl ring-1 ring-black/5">
      <div
        className="relative h-32 md:h-40 xl:h-60 cursor-pointer overflow-hidden"
        onClick={() => router.push(`/items/${item.id}`)}
      >
        <Image
          src={item.image}
          alt={item.name[locale]}
          fill
          className="object-cover transition duration-500 hover:scale-105"
        />

        {item.isNew ? (
          <span className="absolute left-2 top-2 md:left-3 md:top-3 rounded-full bg-primary-600 px-2 md:px-3 py-1 text-xs font-semibold text-white">
            {t("new")}
          </span>
        ) : null}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="absolute right-2 top-2 md:right-3 md:top-3 flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-full bg-white/90 text-red-500 shadow-md transition hover:scale-105"
          aria-label={t("remove")}
        >
          <Trash2 size={18} />
        </button>
      </div>

      <div className="space-y-2 md:space-y-4 p-2 md:p-5">
        <div>
          <h3 className="text-base md:text-xl font-bold text-gray-900 ">
            {item.name[locale]}
          </h3>
          <p className="md:mt-2 line-clamp-2 text-sm leading-7 text-gray-500">
            {item.description[locale]}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm md:text-lg font-extrabold text-primary-600">
            {formatPrice(item.price, locale)}
          </span>

          <div className="flex items-center gap-1 md:gap-2 text-sm text-gray-400">
            <Heart size={16} className="fill-current text-red-500" />
            {t("saved")}
          </div>
        </div>

        <div className="grid gap-2 md:gap-3 sm:grid-cols-2">
          <Button
            variant="outline"
            leftIcon={<ShoppingCart size={16} />}
            onClick={onAddToCart}
          >
            {t("addToCart")}
          </Button>

          <Button onClick={onBuyNow}>{t("buyNow")}</Button>
        </div>
      </div>
    </div>
  );
};

export default WishlistItemCard;
