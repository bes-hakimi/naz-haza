"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

import type { Locale } from "@/src/types/locale";
import { Product, ProductColor, ProductSize, ProductWeight, ProductVariant } from "@/src/types/product";

import ProductDetailsGallery from "./ProductDetailsGallery";
import ProductDetailsInfo from "./ProductDetailsInfo";
import PopularProducts from "@/src/components/home/PopularProducts";

interface ProductDetailsContentProps {
  product: Product;
}

const ProductDetailsContent = ({ product }: ProductDetailsContentProps) => {
  const locale = useLocale() as Locale;
  const t = useTranslations("productDetails");

  // -----------------------------
  // Selected states (NO any)
  // -----------------------------
  const [selectedColor, setSelectedColor] = useState<ProductColor | undefined>(
    product.colors?.[0]
  );

  const [selectedSize, setSelectedSize] = useState<ProductSize | undefined>(
    product.sizes?.[0]
  );

  const [selectedWeight, setSelectedWeight] = useState<ProductWeight | undefined>(
    product.weights?.[0]
  );

  // -----------------------------
  // Resolve Variant
  // -----------------------------
  const selectedVariant = useMemo<ProductVariant | undefined>(() => {
    return product.variants?.find((variant) => {
      return (
        variant.colorId === selectedColor?.id &&
        variant.sizeId === selectedSize?.id &&
        variant.weightId === selectedWeight?.id
      );
    });
  }, [product.variants, selectedColor, selectedSize, selectedWeight]);

  return (
    <main>
      <div className="w-full space-y-4 md:space-y-8">
        <div className="mt-20 grid gap-4 md:gap-8 lg:grid-cols-[1.05fr_0.95fr]">

          {/* GALLERY */}
          <ProductDetailsGallery
            product={product}
            selectedColor={selectedColor}
            selectedVariant={selectedVariant}
            locale={locale}
            newLabel={t("new")}
          />

          {/* INFO */}
          <ProductDetailsInfo
            product={product}
            locale={locale}
            selectedColor={selectedColor}
            selectedSize={selectedSize}
            selectedWeight={selectedWeight}
            selectedVariant={selectedVariant}
            onColorChange={setSelectedColor}
            onSizeChange={setSelectedSize}
            onWeightChange={setSelectedWeight}
            labels={{
              category: t("category"),
              addToCart: t("addToCart"),
              wishlist: t("wishlist"),
              buyNow: t("buyNow"),
              color: t("color"),
              size: t("size"),
              weight: t("weight"),
            }}
          />
        </div>
        <div className="border-t border-t-gray-300 py-2">
        <PopularProducts />
        </div>
      </div>
    </main>
  );
};

export default ProductDetailsContent;