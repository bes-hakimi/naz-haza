// src/components/ui/CustomCheckbox.tsx
"use client";

interface CustomCheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}

const CustomCheckbox = ({
  label,
  checked,
  onChange,
  className = "",
}: CustomCheckboxProps) => {
  return (
    <label className={`inline-flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300 ${className}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:focus:ring-gray-500"
      />
      {label}
    </label>
  );
};

export default CustomCheckbox;
