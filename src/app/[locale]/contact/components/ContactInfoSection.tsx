// src/app/[locale]/contact/components/ContactInfoSection.tsx
import type { Locale } from "@/src/types/locale";
import { ContactInfoItem } from "@/src/types/contact";
import ContactInfoCard from "./ContactInfoCard";

interface ContactInfoSectionProps {
  title: string;
  description: string;
  items: ContactInfoItem[];
  locale: Locale;
}

const ContactInfoSection = ({
  title,
  description,
  items,
  locale,
}: ContactInfoSectionProps) => {
  return (
    <section className="rounded-xl p-6 shadow-xl ring-1 ring-black/5 dark:ring-gray-700 md:p-8">
      <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-300">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base">
        {description}
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {items.map((item) => (
          <ContactInfoCard
            key={item.id}
            title={item.title[locale]}
            value={item.value}
            href={item.href}
          />
        ))}
      </div>
    </section>
  );
};

export default ContactInfoSection;
