"use client";

import { WhyFeature } from "@/src/types/whyChooseUs";
import { useLocale } from "next-intl";
import {
  Gem,
  Diamond,
  Sparkles,
  Landmark,
} from "lucide-react";

interface Props {
  feature: WhyFeature;
}

const icons = {
  gem: Gem,
  diamond: Diamond,
  sparkles: Sparkles,
  landmark: Landmark,
};

const FeatureCard = ({ feature }: Props) => {
  const locale = useLocale() as "en" | "fa";
  const Icon = icons[feature.icon as keyof typeof icons];
  if (!Icon) {
    return null;
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-2 md:p-4 rounded-lg dark:hover:shadow-gray-800 hover:shadow-xl shadow-primary-700 transition text-center">
      <div className="flex justify-center mb-2 md:mb-4 text-primary-600">
        <Icon size={32} />
      </div>

      <h3 className="text-sm md:text-lg font-bold text-gray-800 dark:text-gray-300">
        {feature.title[locale]}
      </h3>

      <p className="text-sm text-gray-500 mt-1 md:mt-2 dark:text-gray-400">
        {feature.description[locale]}
      </p>
    </div>
  );
};

export default FeatureCard;