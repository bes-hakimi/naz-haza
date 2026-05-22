"use client";

import { foods } from "@/src/data/food";
import ProductCard from "@/src/components/ui/ProductCard";
import { useTranslations } from "next-intl";

export default function NewFoods() {
  const t = useTranslations("Sections");

  return (
    <section>
      <h2 className="text-lgmd:text-2xl font-bold mb-6">
        {t("newFoods")}
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {foods.slice(0, 4).map((food) => (
          <ProductCard key={food.id} item={food} />
        ))}
      </div>
    </section>
  );
}