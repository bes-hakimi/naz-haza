"use client";

import { drinks } from "@/src/data/drink";
import ProductCard from "@/src/components/ui/ProductCard";
import { useTranslations } from "next-intl";

export default function NewDrinks() {
  const t = useTranslations("Sections");

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">
        {t("newDrinks")}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {drinks.slice(0, 4).map((drink) => (
          <ProductCard key={drink.id} item={drink} />
        ))}
      </div>
    </section>
  );
}