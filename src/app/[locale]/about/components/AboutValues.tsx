// src/app/[locale]/about/components/AboutValues.tsx
import { AboutValue } from "@/src/types/about";
import type { Locale } from "@/src/types/locale";

interface AboutValuesProps {
  title: string;
  items: AboutValue[];
  locale: Locale;
}

const AboutValues = ({ title, items, locale }: AboutValuesProps) => {
  return (
    <section className="rounded-xl bg-white dark:bg-black p-4 ring-1 ring-black/5 dark:ring-gray-700 md:p-8">
      <h2 className="text-lg md:text-xl xl:text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-300">
        {title}
      </h2>

      <div className="mt-4 md:mt-8 grid gap-3 md:gap-5 md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-lg border border-amber-100 bg-amber-50/60 dark:bg-gray-800 dark:border-gray-700 p-3 md:p-5"
          >
            <h3 className="text-base md:text-xl font-bold text-gray-900 dark:text-gray-300">
              {item.title[locale]}
            </h3>
            <p className="mt-1 md:mt-3 text-xs md:text-sm leading-7 text-gray-600 dark:text-gray-400">
              {item.description[locale]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutValues;
