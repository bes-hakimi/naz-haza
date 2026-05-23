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
        <h1 className="text-lg md:text-2xl xl:text-5xl font-extrabold text-white leading-tight">
          {t("title")}
        </h1>

        {/* Subtitle */}
        <p className="sm:mt-2 md:mt-5 text-white/70 text-base md:text-xl">
          {t("subtitle")}
        </p>

        {/* CTA Buttons */}
        <div className="mt-4 md:mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            variant="primary"
            className="w-fit"
          >
            {t("button")}
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default HeroContent;