"use client";

import { cn } from "@/src/utils/utils";

export interface ProductWeight {
  id: string;

  label: string;

  value: number;

  unit: "g" | "kg";

  priceAdjustment?: number;

  stock?: number;
}

interface ProductWeightSelectorProps {
  weights?: ProductWeight[];
  selected?: ProductWeight;
  onChange: (weight: ProductWeight) => void;
  label?: string;
  currency?: string;
}

const ProductWeightSelector = ({
  weights,
  selected,
  onChange,
  label = "Weight",
  currency = "AF",
}: ProductWeightSelectorProps) => {
  if (!weights?.length) return null;

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
          {label}
        </h3>

        {selected && (
          <p className="mt-1 text-sm font-medium text-primary-600">
            {selected.label}
          </p>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {weights.map((weight) => {
          const isSelected = selected?.id === weight.id;
          const outOfStock = weight.stock === 0;

          return (
            <button
              key={weight.id}
              type="button"
              disabled={outOfStock}
              onClick={() => onChange(weight)}
              className={cn(
                "group relative overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300",
                "hover:-translate-y-1 hover:shadow-lg",

                isSelected
                  ? "border-primary-500 bg-primary-50 dark:bg-primary-950 ring-2 ring-primary-200 dark:ring-primary-900"
                  : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800",

                outOfStock &&
                  "cursor-not-allowed opacity-50 grayscale"
              )}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-gray-100">
                    {weight.label}
                  </h4>

                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    {weight.value} {weight.unit}
                  </p>
                </div>

                {isSelected && (
                  <div className="h-3 w-3 rounded-full bg-primary-500" />
                )}
              </div>

              {weight.priceAdjustment ? (
                <div className="mt-3">
                  <span className="rounded-full bg-primary-100 dark:bg-primary-900 px-2 py-1 text-xs font-medium text-primary-700 dark:text-primary-300">
                    +{weight.priceAdjustment} {currency}
                  </span>
                </div>
              ) : null}

              {outOfStock && (
                <p className="mt-3 text-xs text-red-500">
                  Out of stock
                </p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ProductWeightSelector;