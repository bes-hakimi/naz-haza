
import { useState, useMemo, useCallback } from 'react';
import { FilterState, SortState } from '../types';

interface UseDataTableProps<T> {
  data: T[];
  searchFields?: (keyof T)[];
  defaultSort?: SortState;
  defaultFilters?: FilterState;
}

export function useDataTable<T extends Record<string, any>>({
  data,
  searchFields = [],
  defaultSort = { field: '', order: 'asc' },
  defaultFilters = {},
}: UseDataTableProps<T>) {
  const [searchText, setSearchText] = useState('');
  const [sort, setSort] = useState<SortState>(defaultSort);
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  // فیلتر کردن داده‌ها
  const filteredData = useMemo(() => {
    let result = [...data];

    // فیلتر جستجو
    if (searchText && searchFields.length > 0) {
      result = result.filter(item =>
        searchFields.some(field => {
          const value = item[field];
          return value?.toString().toLowerCase().includes(searchText.toLowerCase());
        })
      );
    }

    // فیلترهای ستونی
    Object.entries(filters).forEach(([key, filterValue]) => {
      if (filterValue !== null && filterValue !== '' && filterValue !== undefined) {
        result = result.filter(item => {
          const itemValue = item[key];
          if (typeof filterValue === 'string') {
            return itemValue?.toString().toLowerCase().includes(filterValue.toLowerCase());
          }
          return itemValue === filterValue;
        });
      }
    });

    return result;
  }, [data, searchText, searchFields, filters]);

  // مرتب‌سازی داده‌ها
  const sortedData = useMemo(() => {
    if (!sort.field) return filteredData;

    return [...filteredData].sort((a, b) => {
      const aVal = a[sort.field];
      const bVal = b[sort.field];
      
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sort.order === 'asc' ? aVal - bVal : bVal - aVal;
      }
      
      const compare = String(aVal).localeCompare(String(bVal));
      return sort.order === 'asc' ? compare : -compare;
    });
  }, [filteredData, sort]);

  const handleSort = useCallback((field: string) => {
    setSort(prev => ({
      field,
      order: prev.field === field && prev.order === 'asc' ? 'desc' : 'asc',
    }));
  }, []);

  const handleFilter = useCallback((key: string, value: string | number | boolean | null) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters(defaultFilters);
    setSearchText('');
  }, [defaultFilters]);

  return {
    searchText,
    setSearchText,
    sort,
    setSort,
    filters,
    setFilters,
    filteredData: sortedData,
    handleSort,
    handleFilter,
    clearFilters,
  };
}