// src/components/ui/QuantityControl.tsx
"use client";

interface QuantityControlProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

const QuantityControl = ({
  quantity,
  onIncrease,
  onDecrease,
}: QuantityControlProps) => {
  return (
    <div className="inline-flex items-center rounded-full overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-sm">
      <button
        type="button"
        onClick={onDecrease}
        className="px-2 py-1 md:px-4 md:py-1 text-sm md:text-lg text-gray-700 dark:text-gray-400 transition hover:bg-gray-50 dark:hover:bg-gray-800"
      >
        -
      </button>
      <span className="min-w-6 md:min-w-10 text-center text-xs md:text-sm font-semibold text-gray-900 dark:text-gray-300">
        {quantity}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        className="px-2 py-1 md:px-4 md:py-1 text-sm md:text-lg text-gray-700 dark:text-gray-400 transition hover:bg-gray-50 dark:hover:bg-gray-800"
      >
        +
      </button>
    </div>
  );
};

export default QuantityControl;
