// src/app/[locale]/contact/components/ContactPageContent.tsx
"use client";

import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/src/types/locale";
import { contactInfo } from "@/src/data/contact";
import ContactForm from "./ContactForm";
import ContactInfoSection from "./ContactInfoSection";
import ContactMap from "./ContactMap";
import PageHero from "@/src/components/ui/PageHero";

const ContactPageContent = () => {
  const t = useTranslations("contact");
  const locale = useLocale() as Locale;

  return (
    <main className="">
      <div className="w-full space-y-4 md:space-y-8">
        <PageHero
          badge={t("hero.badge")}
          title={t("hero.title")}
          description={t("hero.description")}
        />

        <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
          <ContactInfoSection
            title={t("info.title")}
            description={t("info.description")}
            items={contactInfo}
            locale={locale}
          />

          <ContactForm
            title={t("form.title")}
            description={t("form.description")}
            labels={{
              name: t("form.fields.name"),
              email: t("form.fields.email"),
              subject: t("form.fields.subject"),
              message: t("form.fields.message"),
              button: t("form.fields.button"),
            }}
            placeholders={{
              name: t("form.placeholders.name"),
              email: t("form.placeholders.email"),
              subject: t("form.placeholders.subject"),
              message: t("form.placeholders.message"),
            }}
          />
        </div>

        <ContactMap
          title={t("map.title")}
          description={t("map.description")}
        />
      </div>
    </main>
  );
};

export default ContactPageContent;
