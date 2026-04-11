"use client";

import Button from "../../ui/Button";
import { useTranslations } from "next-intl";

const HeroContent = () => {
  const t = useTranslations("Hero");

  return (
    <div className="relative z-10 text-center text-white px-4">
      <h1 className="text-4xl md:text-6xl font-bold leading-tight">
        {t("title")}
      </h1>

      <p className="mt-4 text-lg md:text-xl text-gray-200">
        {t("subtitle")}
      </p>

      <Button variant="primary" className="mt-4">
        {t("button")}
      </Button>
    </div>
  );
};

export default HeroContent;