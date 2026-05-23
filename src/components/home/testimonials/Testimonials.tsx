"use client";

import { testimonials } from "@/src/data/testimonials";
import TestimonialCard from "./TestimonialCard";
import { useTranslations } from "next-intl";

const Testimonials = () => {
  const t = useTranslations("testimonials");

  return (
    <section className="py-5 md:py-10 px-3 md:px-6 bg-gray-100 dark:bg-black dark:border dark:border-gray-700 rounded-lg">
      {/* Header */}
      <div className="text-center mb-5 md:mb-10">
        <h2 className="text-base sm:text-lg md:text-2xl font-bold">
          {t("testimonials")}
        </h2>
        <p className="text-sm md:text-base text-gray-500 mt-1 md:mt-2 dark:text-gray-400">
          {t("testimonialsDesc")}
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6">
        {testimonials.map((item) => (
          <TestimonialCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;