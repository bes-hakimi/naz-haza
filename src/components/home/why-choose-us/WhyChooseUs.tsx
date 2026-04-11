"use client";

import { whyChooseUs } from "@/src/data/whyChooseUs";
import FeatureCard from "./FeatureCard";
import { useTranslations } from "next-intl";

const WhyChooseUs = () => {
  const t = useTranslations("whyChooseUs");

  return (
    <section className="py-16 px-6 bg-primary-500 rounded-lg">
      {/* Title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white">
          {t("whyChooseUs")}
        </h2>
        <p className="text-gray-100 mt-2">
          {t("whyChooseUsDesc")}
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {whyChooseUs.map((feature) => (
          <FeatureCard key={feature.id} feature={feature} />
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;