// src/app/[locale]/about/components/AboutPageContent.tsx
"use client";

import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/src/types/locale";
import { aboutGallery, aboutStats, aboutValues } from "@/src/data/about";
import AboutCTA from "./AboutCTA";
import AboutGallery from "./AboutGallery";
import AboutHero from "./AboutHero";
import AboutStats from "./AboutStats";
import AboutStory from "./AboutStory";
import AboutValues from "./AboutValues";

const AboutPageContent = () => {
  const t = useTranslations("about");
  const locale = useLocale() as Locale;

  return (
    <main className="min-h-screen">
      <div className="mx-auto w-full space-y-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <AboutHero
          badge={t("hero.badge")}
          title={t("hero.title")}
          description={t("hero.description")}
        />

        <AboutStats items={aboutStats} locale={locale} />

        <AboutStory
          title={t("story.title")}
          paragraphOne={t("story.paragraphOne")}
          paragraphTwo={t("story.paragraphTwo")}
        />

        <AboutValues
          title={t("valuesTitle")}
          items={aboutValues}
          locale={locale}
        />

        <AboutGallery
          title={t("galleryTitle")}
          items={aboutGallery}
          locale={locale}
        />

        <AboutCTA
          title={t("cta.title")}
          description={t("cta.description")}
          buttonLabel={t("cta.button")}
        />
      </div>
    </main>
  );
};

export default AboutPageContent;
