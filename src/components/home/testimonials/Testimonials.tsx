"use client";

import { testimonials } from "@/src/data/testimonials";
import TestimonialCard from "./TestimonialCard";
import { useTranslations } from "next-intl";

const Testimonials = () => {
  const t = useTranslations("testimonials");

  return (
    <section className="py-16 px-6 bg-gray-100 rounded-lg">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">
          {t("testimonials")}
        </h2>
        <p className="text-gray-500 mt-2">
          {t("testimonialsDesc")}
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((item) => (
          <TestimonialCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;