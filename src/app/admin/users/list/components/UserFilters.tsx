// src/components/admin/filters/UserFilters.tsx
'use client';

import SearchInput from '@/src/components/ui/SearchInput';
import CustomSelect from '@/src/components/ui/CustomSelect';
import FilterSection from '@/src/components/admin/filters/FilterSection';

interface UserFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  roleFilter: string;
  onRoleChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  roleOptions: { label: string; value: string }[];
  statusOptions: { label: string; value: string }[];
  onClear: () => void;
}

export default function UserFilters({
  search,
  onSearchChange,
  roleFilter,
  onRoleChange,
  statusFilter,
  onStatusChange,
  roleOptions,
  statusOptions,
  onClear,
}: UserFiltersProps) {
  return (
    <FilterSection onClear={onClear}>
      <SearchInput
        value={search}
        onChange={onSearchChange}
        placeholder="جستجوی کاربران..."
      />
      <CustomSelect
        value={roleFilter}
        onChange={onRoleChange}
        options={roleOptions}
        placeholder="همه نقش‌ها"
      />
      <CustomSelect
        value={statusFilter}
        onChange={onStatusChange}
        options={statusOptions}
        placeholder="همه وضعیت‌ها"
      />
    </FilterSection>
  );
}