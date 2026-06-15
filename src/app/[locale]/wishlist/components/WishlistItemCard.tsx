"use client";

import Image from "next/image";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import Button from "@/src/components/ui/Button";
import { WishlistItem } from "@/src/types/wishlist";
import type { Locale } from "@/src/types/locale";
import { formatPrice } from "@/src/utils/formatPrice";

interface WishlistItemCardProps {
  item: WishlistItem;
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
    <div className="overflow-hidden rounded-lg md:rounded-xl bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black/5">

      {/* IMAGE */}
      <div
        className="relative h-32 md:h-40 xl:h-60 cursor-pointer overflow-hidden"
        onClick={() => router.push(`/menu/${item.product.slug}`)}
      >
        <Image
          src={
            item.variant?.image ||
            item.product.thumbnail
          }
          alt={item.product.name[locale]}
          fill
          className="object-cover transition duration-500 hover:scale-105"
        />

        {item.product.isNew && (
          <span className="absolute left-2 top-2 md:left-3 md:top-3 rounded-full bg-primary-600 px-2 md:px-3 py-1 text-xs font-semibold text-white">
            {t("new")}
          </span>
        )}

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

      {/* CONTENT */}
      <div className="space-y-1 md:space-y-2 xl:space-y-4 p-3 md:p-5">

        <div>
          <h3 className="text-base md:text-xl font-bold text-gray-900 dark:text-gray-300">
            item.product.name[locale]
          </h3>

          <p className="sm:mt-1 md:mt-2 line-clamp-2 text-sm leading-6 md:leading-7 text-gray-500">
            item.product.description[locale]
          </p>
        </div>

        {/* PRICE + STATUS */}
        <div className="flex items-center justify-between">
          <span className="text-sm md:text-lg font-extrabold text-primary-600">
            {formatPrice(
              item.variant?.price ??
              item.product.basePrice,
              locale
            )}
          </span>

          <div className="flex items-center gap-1 text-xs md:text-sm text-gray-400">
            <Heart size={16} className="text-red-500 fill-current" />
            {t("saved")}
          </div>
        </div>

        {/* ACTIONS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3">

          <Button
            variant="outline"
            size="sm"
            leftIcon={<ShoppingCart size={16} />}
            onClick={onAddToCart}
            fullWidth
            className="dark:text-gray-300 dark:hover:bg-gray-700 dark:border-gray-700"
          >
            {t("addToCart")}
          </Button>

          <Button
            size="sm"
            variant="primary"
            onClick={onBuyNow}
            fullWidth
          >
            {t("buyNow")}
          </Button>

        </div>

      </div>
    </div>
  );
};

export default WishlistItemCard;