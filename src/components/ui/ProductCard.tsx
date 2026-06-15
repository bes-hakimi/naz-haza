"use client";

import { Product } from "@/src/types/product";
import { ShoppingCart, Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { formatPrice } from "@/src/utils/formatPrice";
import type { Locale } from "@/src/types/locale";
import { useCart } from "@/src/context/CartContext";
import { useWishlist } from "@/src/context/WishlistContext";

interface Props {
  item: Product;
}

const ProductCard = ({ item }: Props) => {
  const router = useRouter();
  const locale = useLocale() as Locale;
  const t = useTranslations("common");

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const liked = isInWishlist(item.id);

  return (
    <div
      onClick={() => router.push(`/${locale}/menu/${item.id}`)}
      className="cursor-pointer bg-white dark:bg-gray-800 dark:border dark:border-gray-700 rounded-lg md:rounded-xl shadow-md overflow-hidden hover:shadow-xl transition relative"
    >
      {/* Image */}
      <div className="relative h-48 w-full">
        <Image
          src={item.thumbnail}
          alt={item.name[locale]}
          fill
          className="object-cover"
        />
      </div>

      {/* Badge */}
      {item.isNew && (
        <span className="absolute top-2 left-2 bg-primary-600 text-white text-xs px-2 py-1 rounded">
          {t("new")}
        </span>
      )}

      {/* Content */}
      <div className="p-2 md:p-4">
        <h3 className="text-sm md:text-lg font-semibold text-gray-800 dark:text-gray-300">
          {item.name[locale]}
        </h3>

        <p className="text-xs md:text-sm text-gray-500 mt-1 line-clamp-2 dark:text-gray-400">
          {item.description[locale]}
        </p>

        <div className="flex items-center justify-between mt-4">
          <span className="text-primary-600 font-bold">
            {formatPrice(item.basePrice, locale)}
          </span>

          <div className="flex gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart({ product: item });
              }}
            >
              <ShoppingCart size={18} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleWishlist({ product: item });
              }}
              className={liked ? "text-red-500" : "text-gray-600 hover:text-red-500"}
            >
              <Heart size={18} fill={liked ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;