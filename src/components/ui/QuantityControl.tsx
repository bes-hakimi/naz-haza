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
    <div className="inline-flex items-center rounded-full border border-gray-200 bg-white shadow-sm">
      <button
        type="button"
        onClick={onDecrease}
        className="px-2 py-1 md:px-4 md:py-2 text-sm md:text-lg text-gray-700 transition hover:bg-gray-50"
      >
        -
      </button>
      <span className="min-w-6 md:min-w-10 text-center text-xs md:text-sm font-semibold text-gray-900">
        {quantity}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        className="px-2 py-1 md:px-4 md:py-2 text-sm md:text-lg text-gray-700 transition hover:bg-gray-50"
      >
        +
      </button>
    </div>
  );
};

export default QuantityControl;
