"use client";

import Button from "../../ui/Button";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";

const HeroContent = () => {
  const t = useTranslations("Hero");
  const locale = useLocale();

  return (
    <div
      dir={locale === "fa" ? "rtl" : "ltr"}
      className="relative z-10 h-full flex items-center justify-center px-4 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-3xl"
      >

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
          {t("title")}
        </h1>

        {/* Subtitle */}
        <p className="mt-5 text-white/70 text-base md:text-lg">
          {t("subtitle")}
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            variant="primary"
            className="px-6 py-3 text-lg shadow-lg hover:scale-105 transition"
          >
            {t("button")}
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default HeroContent;