"use client";

import { SlidersHorizontal } from "lucide-react";
import SearchInput from "@/src/components/ui/SearchInput";
import CustomSelect, { SelectOption } from "@/src/components/ui/CustomSelect";
import CustomCheckbox from "@/src/components/ui/CustomCheckbox";

// نوع‌های جدید برای فروشگاه لباس و جواهرات
type ProductType = "all" | "clothing" | "jewelry" | "accessories";
type SortType = "default" | "price-low" | "price-high" | "newest";

interface ShopFiltersProps {
  search: string;
  type: ProductType;
  category: string;
  onlyNew: boolean;
  sort: SortType;
  resultText: string;
  typeOptions: SelectOption[];
  categoryOptions: SelectOption[];
  sortOptions: SelectOption[];
  onSearchChange: (value: string) => void;
  onTypeChange: (value: ProductType) => void;
  onCategoryChange: (value: string) => void;
  onOnlyNewChange: (checked: boolean) => void;
  onSortChange: (value: SortType) => void;
  labels: {
    title: string;
    search: string;
    searchPlaceholder: string;
    type: string;
    category: string;
    sort: string;
    onlyNew: string;
  };
}

const ShopFilters = ({
  search,
  type,
  category,
  onlyNew,
  sort,
  resultText,
  typeOptions,
  categoryOptions,
  sortOptions,
  onSearchChange,
  onTypeChange,
  onCategoryChange,
  onOnlyNewChange,
  onSortChange,
  labels,
}: ShopFiltersProps) => {
  return (
    <div className="mt-4 md:mt-8 rounded-xl border border-gray-200 bg-white/85 dark:bg-black dark:border dark:border-gray-700 p-3 sm:p-6 relative z-50">
      <div className="mb-3 md:mb-5 flex items-center gap-2 text-gray-900">
        <SlidersHorizontal className="h-5 w-5 text-primary-600" />
        <h2 className="text-lg font-bold sm:text-xl dark:text-gray-300">{labels.title}</h2>
      </div>

      <div className="grid grid-cols-2 gap-3 md:gap-4 md:grid-cols-2 xl:grid-cols-5">
        <SearchInput
          className="xl:col-span-2"
          label={labels.search}
          placeholder={labels.searchPlaceholder}
          value={search}
          onChange={onSearchChange}
        />

        <CustomSelect
          label={labels.type}
          value={type}
          onChange={(value) => onTypeChange(value as ProductType)}
          options={typeOptions}
        />

        <CustomSelect
          label={labels.category}
          value={category}
          onChange={onCategoryChange}
          options={categoryOptions}
        />

        <CustomSelect
          label={labels.sort}
          value={sort}
          onChange={(value) => onSortChange(value as SortType)}
          options={sortOptions}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <CustomCheckbox
          label={labels.onlyNew}
          checked={onlyNew}
          onChange={onOnlyNewChange}
        />

        <p className="text-sm font-medium text-gray-500 dark:text-gray-300">{resultText}</p>
      </div>
    </div>
  );
};

export default ShopFilters;