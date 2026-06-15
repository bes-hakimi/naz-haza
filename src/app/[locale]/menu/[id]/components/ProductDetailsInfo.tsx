import type { Locale } from "@/src/types/locale";
import ProductPrice from "./product-variant-selector/ProductPrice";
import ProductColorSelector from "./product-variant-selector/ProductColorSelector";
import ProductSizeSelector from "./product-variant-selector/ProductSizeSelector";
import ProductWeightSelector from "./product-variant-selector/ProductWeightSelector";
import ProductDetailsActions from "./ProductDetailsActions";
import { Product, ProductColor, ProductSize, ProductWeight, ProductVariant } from "@/src/types/product";

interface ProductDetailsInfoProps {
  product: Product;
  locale: Locale;

  selectedColor?: ProductColor;
  selectedSize?: ProductSize;
  selectedWeight?: ProductWeight;

  selectedVariant?: ProductVariant;

  onColorChange: (color: ProductColor) => void;
  onSizeChange: (size: ProductSize) => void;
  onWeightChange: (weight: ProductWeight) => void;

  labels: {
    category: string;
    addToCart: string;
    wishlist: string;
    buyNow: string;
    color: string;
    size: string;
    weight: string;
  };
}

const ProductDetailsInfo = ({
  product,
  locale,

  selectedColor,
  selectedSize,
  selectedWeight,

  selectedVariant,

  onColorChange,
  onSizeChange,
  onWeightChange,

  labels,
}: ProductDetailsInfoProps) => {
  const currentPrice =
    selectedVariant?.price ?? product.basePrice;

  const currentStock =
    selectedVariant?.stock;

  return (
    <div className="rounded-lg bg-white dark:bg-gray-800 p-4 md:p-6 border border-gray-300">
      <div className="space-y-6">

        {/* Header */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-600">
            {product.category}
          </p>

          <h1 className="mt-3 text-2xl md:text-4xl font-black tracking-tight text-gray-900 dark:text-gray-100">
            {product.name[locale]}
          </h1>
        </div>

        {/* Description */}
        <p className="leading-8 text-gray-600 dark:text-gray-400">
          {product.description[locale]}
        </p>

        {/* Price */}
        <ProductPrice
          locale={locale}
          price={currentPrice}
          regularPrice={selectedVariant?.regularPrice}
          stock={currentStock}
        />

        {/* Colors */}
        {product.colors?.length ? (
          <ProductColorSelector
            colors={product.colors}
            locale={locale}
            selected={selectedColor}
            onChange={onColorChange}
          />
        ) : null}

        {/* Sizes */}
        {product.sizes?.length ? (
          <ProductSizeSelector
            sizes={product.sizes}
            selected={selectedSize}
            onChange={onSizeChange}
            label={labels.size}
          />
        ) : null}

        {/* Weights */}
        {product.weights?.length ? (
          <ProductWeightSelector
            weights={product.weights}
            selected={selectedWeight}
            onChange={onWeightChange}
            label={labels.weight}
          />
        ) : null}

        {/* Actions */}
        <ProductDetailsActions
          product={product}
          addToCartLabel={labels.addToCart}
          wishlistLabel={labels.wishlist}
          buyNowLabel={labels.buyNow}
        />
      </div>
    </div>
  );
};;

export default ProductDetailsInfo;