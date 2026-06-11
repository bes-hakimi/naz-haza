"use client";

import Button from "../../ui/Button";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { div } from "framer-motion/client";

const HeroContent = () => {
  const t = useTranslations("Hero");
  const locale = useLocale();

  return (
    <div className="relative z-10 h-full flex w-full justify-end items-center">
      <div
        // dir={locale === "fa" ? "rtl" : "ltr"}
        className="flex items-center w-1/2 px-4 text-center "
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-3xl"
        >

          {/* Title */}
          <h1 className="text-base md:text-2xl xl:text-5xl font-extrabold text-white leading-tight">
            {t("title")}
          </h1>

          {/* Subtitle */}
          <p className="sm:mt-2 md:mt-5 text-white/70 text-xs md:text-xl">
            {t("subtitle")}
          </p>

          {/* CTA Buttons */}
          <div className="mt-4 md:mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              variant="primary"
              className="w-fit text-xs "
            >
              {t("button")}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroContent;