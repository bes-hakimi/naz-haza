
'use client';

import { useState } from 'react';
import { FiFilter, FiX } from 'react-icons/fi';
import { Column, FilterState } from '../types';
import Input from '../../Input';
import CustomSelect from '../../CustomSelect';

interface TableFiltersProps {
  columns: Column[];
  filters: FilterState;
  onFilterChange: (key: string, value: string | number | boolean | null) => void;
  onClearFilters: () => void;
}

export default function TableFilters({
  columns,
  filters,
  onFilterChange,
  onClearFilters,
}: TableFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const filterableColumns = columns.filter(col => col.filterable);

  const hasActiveFilters = Object.values(filters).some(v => v !== null && v !== '');

  if (filterableColumns.length === 0) return null;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`inline-flex items-center gap-2 px-3 py-2 text-sm rounded-lg border transition-colors ${
          hasActiveFilters
            ? 'border-primary-500 text-primary-600 bg-primary-50'
            : 'border-gray-300 text-gray-600 hover:border-gray-400'
        }`}
      >
        <FiFilter className="w-4 h-4" />
        فیلترها
        {hasActiveFilters && (
          <span className="w-2 h-2 bg-primary-500 rounded-full" />
        )}
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-30"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute left-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-200 z-40 p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-medium text-gray-800">فیلترها</h4>
              {hasActiveFilters && (
                <button
                  onClick={onClearFilters}
                  className="text-sm text-gray-500 hover:text-error-500 transition-colors"
                >
                  حذف همه
                </button>
              )}
            </div>

            <div className="space-y-4">
              {filterableColumns.map((column) => (
                <div key={column.key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {column.title}
                  </label>
                  {column.filterType === 'select' ? (
                    <CustomSelect
                      value={filters[column.key]?.toString() || ''}
                      onChange={(value) => onFilterChange(column.key, value)}
                      options={[
                        { label: 'همه', value: '' },
                        ...(column.filterOptions || []),
                      ]}
                    />
                  ) : (
                    <Input
                      type={column.filterType === 'number' ? 'number' : 'text'}
                      value={filters[column.key]?.toString() || ''}
                      onChange={(e) => onFilterChange(column.key, e.target.value)}
                      placeholder={`جستجو در ${column.title}...`}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-end mt-4 pt-4 border-t border-gray-100">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 text-sm bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
              >
                اعمال فیلترها
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}