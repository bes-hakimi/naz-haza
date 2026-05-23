"use client";

import { whyChooseUs } from "@/src/data/whyChooseUs";
import FeatureCard from "./FeatureCard";
import { useTranslations } from "next-intl";

const WhyChooseUs = () => {
  const t = useTranslations("whyChooseUs");

  return (
    <section className="py-5 md:py-10 px-3 md:px-6 bg-primary-600 dark:bg-black dark:border dark:border-gray-700 rounded-lg">
      {/* Title */}
      <div className="text-center mb-6 md:mb-12">
        <h2 className="text-base sm:text-lg md:text-2xl font-bold text-white">
          {t("whyChooseUs")}
        </h2>
        <p className="text-sm md:text-base text-gray-100 mt-1 md:mt-2">
          {t("whyChooseUsDesc")}
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-6">
        {whyChooseUs.map((feature) => (
          <FeatureCard key={feature.id} feature={feature} />
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;