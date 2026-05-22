// src/components/ui/SearchInput.tsx
"use client";

import { Search } from "lucide-react";

interface SearchInputProps {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

const SearchInput = ({
  label,
  placeholder,
  value,
  onChange,
  className = "",
}: SearchInputProps) => {
  return (
    <div className={className}>
      <label className="mb-1 md:mb-2 block text-xs md:text-sm font-medium text-gray-700">
        {label}
      </label>

      <div className="relative">
        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-10 md:h-12 w-full rounded-lg md:rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-sm text-gray-800 outline-none transition focus:border-primary-500"
        />
      </div>
    </div>
  );
};

export default SearchInput;
