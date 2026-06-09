// src/components/admin/filters/MessageFilters.tsx
'use client';

import SearchInput from '@/src/components/ui/SearchInput';
import CustomSelect from '@/src/components/ui/CustomSelect';
import FilterSection from '@/src/components/admin/filters/FilterSection';

interface MessageFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  priorityFilter: string;
  onPriorityChange: (value: string) => void;
  statusOptions: { label: string; value: string }[];
  priorityOptions: { label: string; value: string }[];
  onClear: () => void;
}

export default function MessageFilters({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  priorityFilter,
  onPriorityChange,
  statusOptions,
  priorityOptions,
  onClear,
}: MessageFiltersProps) {
  return (
    <FilterSection onClear={onClear}>
      <SearchInput
        value={search}
        onChange={onSearchChange}
        placeholder="جستجوی پیام‌ها..."
      />
      <CustomSelect
        value={statusFilter}
        onChange={onStatusChange}
        options={statusOptions}
        placeholder="همه وضعیت‌ها"
      />
      <CustomSelect
        value={priorityFilter}
        onChange={onPriorityChange}
        options={priorityOptions}
        placeholder="همه اولویت‌ها"
      />
    </FilterSection>
  );
}