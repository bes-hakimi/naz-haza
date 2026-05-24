// src/app/[locale]/about/components/AboutStats.tsx
import { AboutStat } from "@/src/types/about";
import type { Locale } from "@/src/types/locale";

interface AboutStatsProps {
  items: AboutStat[];
  locale: Locale;
}

const AboutStats = ({ items, locale }: AboutStatsProps) => {
  return (
    <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="rounded-lg md:rounded-xl bg-white dark:bg-gray-800 p-3 md:p-6 text-center border border-gray-200 dark:border-gray-700"
        >
          <div className="text-xl md:text-3xl font-extrabold text-primary-600">
            {item.value}
          </div>
          <p className="mt-2 text-sm font-medium text-gray-600 dark:text-gray-300">
            {item.label[locale]}
          </p>
        </div>
      ))}
    </section>
  );
};

export default AboutStats;
