"use client";

import { categories } from "@/src/data/categories";
import CategoryCard from "./CategoryCard";
import { useTranslations } from "next-intl";

const CategorySection = () => {
  const t = useTranslations("category");

  return (
    <section className="overflow-hidden py-5 md:py-10">
      <h2 className="text-lg md:text-2xl font-bold mb-4 md:mb-8 text-center">
        {t("categories")}
      </h2>

      <div className="relative w-full overflow-hidden">
        {/* Gradient fade left */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-12 bg-linear-to-r from-white to-transparent z-10" />

        {/* Gradient fade right */}
        <div className="pointer-events-none absolute right-0 top-0 h-full w-12 bg-linear-to-l from-white to-transparent z-10" />

        <div className="marquee flex gap-4 w-max">
          {[...categories, ...categories].map((cat, index) => (
            <div key={index} className="w-28 md:w-52 shrink-0">
              <CategoryCard
                category={cat}
                onClick={() => console.log(cat.id)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;