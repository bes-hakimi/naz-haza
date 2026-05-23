"use client";

import Image from "next/image";
import { GalleryItem } from "@/src/types/gallery";
import { useLocale } from "next-intl";

interface Props {
  item: GalleryItem;
}

const GalleryItemCard = ({ item }: Props) => {
  const locale = useLocale() as "en" | "fa";

  return (
    <div className="relative group cursor-pointer overflow-hidden rounded-xl dark:border dark:border-gray-700">
      <Image
        src={item.image}
        alt={item.title?.[locale] || "gallery image"}
        width={500}
        height={400}
        className="w-full h-32 md:h-60 object-cover group-hover:scale-110 transition duration-500"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition" />

      {/* Text */}
      {item.title && (
        <div className="absolute bottom-2 left-2 md:bottom-3 md:left-3 text-white">
          <h3 className="text-sm font-semibold">
            {item.title[locale]}
          </h3>
        </div>
      )}
    </div>
  );
};

export default GalleryItemCard;