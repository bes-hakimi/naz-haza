import Image from "next/image";
import { useMemo, useState } from "react";

import type { Locale } from "@/src/types/locale";
import { Product, ProductColor, ProductVariant } from "@/src/types/product";

interface ProductDetailsGalleryProps {
  product: Product;

  selectedColor?: ProductColor;
  selectedVariant?: ProductVariant;

  locale: Locale;
  newLabel: string;
}

const ProductDetailsGallery = ({
  product,
  selectedColor,
  selectedVariant,
  locale,
  newLabel,
}: ProductDetailsGalleryProps) => {
  // current selected image index
  const [activeIndex, setActiveIndex] = useState(0);

  // resolve main images
  const images: string[] = useMemo(() => {
    if (selectedVariant?.image) {
      return [selectedVariant.image];
    }

    if (selectedColor?.image) {
      return [selectedColor.image];
    }

    return product.gallery?.map((item) => item.image) ?? [];
  }, [selectedVariant, selectedColor, product.gallery]);
  const activeImage = images[activeIndex] ?? product.thumbnail;

  const alt = product.name[locale];

  return (
    <div className="relative overflow-hidden rounded-lg bg-white ring-1 ring-black/5">

      {/* MAIN IMAGE */}
      <div className="relative h-72 md:h-full w-full">
        {activeImage && (
          <Image
            src={activeImage}
            alt={alt}
            fill
            priority
            className="object-cover transition-all duration-300"
          />
        )}
      </div>

      {/* THUMBNAILS */}
      {images.length > 1 && (
        <div className="flex gap-2 p-3 overflow-x-auto">
          {images.map((img, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`relative w-16 h-16 rounded-md overflow-hidden border ${index === activeIndex
                  ? "border-primary-500"
                  : "border-gray-200"
                }`}
            >
              <Image
                src={img}
                alt="thumb"
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* NEW BADGE */}
      {product.isNew && (
        <span className="absolute left-4 top-4 rounded-full bg-primary-500 px-4 py-2 text-xs font-semibold text-white shadow-lg">
          {newLabel}
        </span>
      )}
    </div>
  );
};

export default ProductDetailsGallery;