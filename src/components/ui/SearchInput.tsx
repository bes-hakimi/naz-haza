// src/components/ui/SearchInput.tsx
"use client";

import { Search } from "lucide-react";

interface SearchInputProps {
  label?: string;  // اختیاری شد
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

const SearchInput = ({
  label,
  placeholder = "جستجو...",
  value,
  onChange,
  className = "",
}: SearchInputProps) => {
  return (
    <div className={className}>
      {label && (
        <label className="mb-1 md:mb-2 block text-xs md:text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}

      <div className="relative">
        <Search className="absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-10 md:h-12 w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 pr-10 pl-4 text-sm text-gray-800 outline-none transition focus:border-primary-500 dark:focus:border-gray-500 dark:text-gray-300"
        />
      </div>
    </div>
  );
};

export default SearchInput;