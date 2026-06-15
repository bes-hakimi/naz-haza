"use client";

import { cn } from "@/src/utils/utils";

export interface ProductSize {
  id: string;
  name: string;

  priceAdjustment?: number;

  stock?: number;
}

interface ProductSizeSelectorProps {
  sizes?: ProductSize[];
  selected?: ProductSize;
  onChange: (size: ProductSize) => void;
  label?: string;
}

const ProductSizeSelector = ({
  sizes,
  selected,
  onChange,
  label = "Size",
}: ProductSizeSelectorProps) => {
  if (!sizes?.length) return null;

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
          {label}
        </h3>

        {selected && (
          <p className="mt-1 text-sm font-medium text-primary-600">
            {selected.name}
          </p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
        {sizes.map((size) => {
          const isSelected = selected?.id === size.id;
          const outOfStock = size.stock === 0;

          return (
            <button
              key={size.id}
              type="button"
              disabled={outOfStock}
              onClick={() => onChange(size)}
              className={cn(
                "relative rounded-lg border p-2 transition-all duration-300",
                "flex flex-col items-center justify-center",
                "hover:-translate-y-1",

                isSelected
                  ? "border-primary-500 bg-primary-50 dark:bg-primary-950 ring-2 ring-primary-200"
                  : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800",

                outOfStock &&
                  "cursor-not-allowed opacity-50 grayscale"
              )}
            >
              <span className="text-sm font-bold text-gray-900 dark:text-gray-100">
                {size.name}
              </span>

              {size.priceAdjustment ? (
                <span className="mt-1 text-xs text-primary-600">
                  +{size.priceAdjustment}
                </span>
              ) : null}

              {outOfStock && (
                <span className="mt-1 text-[10px] text-red-500">
                  Out of stock
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ProductSizeSelector;