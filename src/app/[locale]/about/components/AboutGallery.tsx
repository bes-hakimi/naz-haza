// src/app/[locale]/about/components/AboutGallery.tsx
import Image from "next/image";
import { AboutGalleryItem } from "@/src/types/about";
import type { Locale } from "@/src/types/locale";

interface AboutGalleryProps {
  title: string;
  items: AboutGalleryItem[];
  locale: Locale;
}

const AboutGallery = ({ title, items, locale }: AboutGalleryProps) => {
  return (
    <section className="rounded-lg md:rounded-xl bg-white dark:bg-black p-4 ring-1 ring-black/5 dark:ring-gray-700 md:p-8">
      <h2 className="text-lg md:text-xl xl:text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-300">
        {title}
      </h2>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="overflow-hidden rounded-lg md:rounded-xl bg-gray-50 dark:bg-gray-800 dark:shadow-md"
          >
            <div className="relative h-44 sm:h-52 md:h-72 w-full">
              <Image
                src={item.image}
                alt={item.title[locale]}
                fill
                className="object-cover transition duration-500 hover:scale-105"
              />
            </div>
            <div className="p-3 md:p-4">
              <h3 className="text-base md:text-lg font-semibold text-gray-800 dark:text-gray-300">
                {item.title[locale]}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutGallery;
