"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { cn } from "@/src/utils/utils";

export interface ProductColor {
  id: string;
  name: {
    en: string;
    fa: string;
  };
  code: string;
  image: string;
}

interface ProductColorSelectorProps {
  colors?: ProductColor[];
  locale: "fa" | "en";
  selected?: ProductColor;
  onChange: (color: ProductColor) => void;
}

const ProductColorSelector = ({
  colors,
  locale,
  selected,
  onChange,
}: ProductColorSelectorProps) => {
  if (!colors?.length) return null;

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
          {locale === "fa" ? "رنگ" : "Color"}
        </h3>

        <p className="mt-1 text-sm text-primary-600 font-medium">
          {selected?.name?.[locale]}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {colors.map((color) => {
          const isSelected = selected?.id === color.id;

          return (
            <button
              key={color.id}
              type="button"
              onClick={() => onChange(color)}
              className={cn(
                "group relative overflow-hidden rounded-lg border bg-white dark:bg-gray-800 transition-all duration-300",
                "hover:-translate-y-1 hover:shadow-lg",
                isSelected
                  ? "border-primary-500 ring-2 ring-primary-200 dark:ring-primary-900"
                  : "border-gray-200 dark:border-gray-700"
              )}
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={color.image}
                  alt={color.name[locale]}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {isSelected && (
                  <div className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-primary-500 text-white shadow-lg">
                    <Check size={16} />
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-3">
                <div className="flex items-center justify-center gap-2">
                  <span
                    className="h-4 w-4 rounded-full border border-gray-300"
                    style={{
                      backgroundColor: color.code,
                    }}
                  />

                  <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                    {color.name[locale]}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ProductColorSelector;