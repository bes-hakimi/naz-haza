// src/components/admin/filters/OrderFilters.tsx
'use client';

import Button from '@/src/components/ui/Button';
import CustomSelect from '@/src/components/ui/CustomSelect';
import SearchInput from '@/src/components/ui/SearchInput';

interface OrderFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  paymentFilter: string;
  onPaymentChange: (value: string) => void;
  statusOptions: { label: string; value: string }[];
  paymentOptions: { label: string; value: string }[];
  onClearFilters: () => void;
}

export default function OrderFilters({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  paymentFilter,
  onPaymentChange,
  statusOptions,
  paymentOptions,
  onClearFilters,
}: OrderFiltersProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <SearchInput
          value={search}
          onChange={onSearchChange}
          placeholder="جستجوی سفارش..."
        />
        <CustomSelect
          value={statusFilter}
          onChange={onStatusChange}
          options={statusOptions}
          placeholder="همه وضعیت‌ها"
        />
        <CustomSelect
          value={paymentFilter}
          onChange={onPaymentChange}
          options={paymentOptions}
          placeholder="همه روش‌های پرداخت"
        />
        <Button variant="outline" onClick={onClearFilters}>
          پاک کردن فیلترها
        </Button>
      </div>
    </div>
  );
}