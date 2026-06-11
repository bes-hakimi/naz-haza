
"use client";

import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/src/types/locale";
import { Items } from "@/src/types/product";
import ProductDetailsGallery from "./ProductDetailsGallery";
import ProductDetailsInfo from "./ProductDetailsInfo";

interface ProductDetailsContentProps {
  item: Items;
}

const ProductDetailsContent = ({ item }: ProductDetailsContentProps) => {
  const locale = useLocale() as Locale;
  const t = useTranslations("productDetails");

  return (
    <main className="">
      <div className="w-full">
        <div className="mt-20 grid gap-4 md:gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <ProductDetailsGallery
            image={item.image}
            alt={item.name[locale]}
            isNew={item.isNew}
            newLabel={t("new")}
          />

          <ProductDetailsInfo
            item={item}
            locale={locale}
            labels={{
              category: t("category"),
              price: t("price"),
              addToCart: t("addToCart"),
              wishlist: t("wishlist"),
              buyNow: t("buyNow"),
            }}
          />
        </div>
      </div>
    </main>
  );
};

export default ProductDetailsContent;
