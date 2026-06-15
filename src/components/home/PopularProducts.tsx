"use client";

import { products } from "@/src/data/products";
import ProductCard from "@/src/components/ui/ProductCard";
import { useTranslations } from "next-intl";

export default function PopularProducts() {
  const t = useTranslations("Sections");

  return (
    <section className="space-y-4 md:space-y-6">
      <h2 className="text-xl md:text-3xl font-bold">
        {t("popularProducts")}
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {products
          .filter((p) => p.isPopular)
          .slice(0, 4)
          .map((product) => (
            <ProductCard
              key={product.id}
               item={product}
            />
          ))}
      </div>
    </section>
  );
}