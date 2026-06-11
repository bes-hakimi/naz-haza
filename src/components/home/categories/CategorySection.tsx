"use client";

import { categories } from "@/src/data/categories";
import CategoryCard from "./CategoryCard";
import { useTranslations } from "next-intl";

const CategorySection = () => {
  const t = useTranslations("category");

  return (
    <section className="overflow-hidden py-5 md:py-10">
      <h2 className="mb-4 text-center text-lg font-bold md:mb-8 md:text-2xl">
        {t("categories")}
      </h2>

      <div className="relative">
        {/* fade left */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-linear-to-r from-white to-transparent dark:from-black" />

        {/* fade right */}
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-linear-to-l from-white to-transparent dark:from-black" />

        <div className="marquee " dir="ltr">
          <div className="marquee-track gap-4">
            <div className="marquee-content gap-4">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="w-28 shrink-0 md:w-52"
                >
                  <CategoryCard category={cat} />
                </div>
              ))}
            </div>

            <div className="marquee-content">
              {categories.map((cat) => (
                <div
                  key={`copy-${cat.id}`}
                  className="w-28 shrink-0 md:w-52"
                >
                  <CategoryCard category={cat} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;