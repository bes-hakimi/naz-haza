"use client";

import Image from "next/image";
import { Category } from "@/src/types/categories";
import { useLocale } from "next-intl";

interface Props {
  category: Category;
  onClick?: () => void;
}

const CategoryCard = ({ category, onClick }: Props) => {
  const locale = useLocale() as "en" | "fa";

  return (
    <div
      onClick={onClick}
      className="relative w-full aspect-4/3 cursor-pointer rounded-lg md:rounded-xl overflow-hidden group shadow-md hover:shadow-xl transition"
    >
      {/* Image */}
      <Image
        src={category.image}
        alt={category.title[locale]}
        fill
         sizes="(max-width: 768px) 112px, 208px"
        className="object-cover group-hover:scale-110 transition duration-500"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition" />

      {/* Text */}
      <div className="absolute bottom-2 left-2 md:bottom-3 md:left-3 text-white">
        <h3 className="text-sm md:text-base font-bold">
          {category.title[locale]}
        </h3>
      </div>
    </div>
  );
};

export default CategoryCard;