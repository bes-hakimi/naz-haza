"use client";

import { categories } from "@/src/data/categories";
import CategoryCard from "./CategoryCard";
import { useTranslations } from "next-intl";

const CategorySection = () => {
  const t = useTranslations("category");

  return (
    <section>
      {/* Title */}
      <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
        {t("categories")}
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {categories.map((cat) => (
          <CategoryCard
            key={cat.id}
            category={cat}
            onClick={() => console.log(cat.id)}
          />
        ))}
      </div>
    </section>
  );
};

export default CategorySection;