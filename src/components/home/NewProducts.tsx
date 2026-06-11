"use client";

import { products } from "@/src/data/products";
import ProductCard from "@/src/components/ui/ProductCard";
import { useTranslations } from "next-intl";

export default function NewProducts() {
  const t = useTranslations("Sections");

  return (
    <section>
      <h2 className="text-lg md:text-2xl font-bold mb-6">
        {t("newProducts")}
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {products.filter(p => p.isNew).slice(0, 4).map((product) => (
          <ProductCard key={product.id} item={product} />
        ))}
      </div>
    </section>
  );
}