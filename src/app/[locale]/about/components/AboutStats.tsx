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
          className="rounded-xl bg-white p-6 text-center shadow-lg ring-1 ring-black/5"
        >
          <div className="text-3xl font-extrabold text-primary-600">
            {item.value}
          </div>
          <p className="mt-2 text-sm font-medium text-gray-600">
            {item.label[locale]}
          </p>
        </div>
      ))}
    </section>
  );
};

export default AboutStats;
