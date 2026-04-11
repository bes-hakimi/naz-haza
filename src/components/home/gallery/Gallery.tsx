"use client";

import { gallery } from "@/src/data/gallery";
import GalleryItemCard from "./GalleryItem";
import { useTranslations } from "next-intl";

const Gallery = () => {
  const t = useTranslations("gallery");

  return (
    <section className="py-16 px-6 bg-white">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold">
          {t("gallery")}
        </h2>
        <p className="text-gray-500 mt-2">
          {t("galleryDesc")}
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {gallery.map((item) => (
          <GalleryItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default Gallery;