// src/components/ui/DataTable/index.tsx
'use client';

import { useState, useMemo } from 'react';
import { FiSearch, FiDownload, FiChevronUp, FiChevronDown } from 'react-icons/fi';
import { DataTableProps, SortState } from './types';
import TablePagination from './components/TablePagination';
import TableFilters from './components/TableFilters';
import { useDataTable } from './hooks/useDataTable';
import { usePagination } from './hooks/usePagination';
import Input from '../Input';

export default function DataTable<T extends Record<string, any>>({
  data,
  columns,
  rowKey,
  loading = false,
  error = null,
  searchable = true,
  searchPlaceholder = 'جستجو...',
  searchFields = [],
  filterable = true,
  sortable = true,
  pagination = true,
  pageSize: initialPageSize = 10,
  pageSizeOptions = [10, 20, 50, 100],
  selectable = false,
  selectedRowKeys = [],
  onSelectRow,
  actions = [],
  bordered = false,
  striped = true,
  hoverable = true,
  emptyText = 'داده‌ای یافت نشد',
  className = '',
  onRowClick,
  onExport,
}: DataTableProps<T>) {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const {
    searchText,
    setSearchText,
    sort,
    handleSort,
    filters,
    handleFilter,
    clearFilters,
    filteredData,
  } = useDataTable({
    data,
    searchFields: searchFields.length > 0 ? searchFields : columns.map(c => c.field).filter(Boolean) as any,
    defaultSort: { field: '', order: 'asc' },
  });

  // صفحه‌بندی
  const paginatedData = useMemo(() => {
    if (!pagination) return filteredData;
    const start = (currentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPage, pageSize, pagination]);

  const totalItems = filteredData.length;

  const handlePageChange = (page: number, newPageSize: number) => {
    if (newPageSize !== pageSize) {
      setPageSize(newPageSize);
      setCurrentPage(1);
    } else {
      setCurrentPage(page);
    }
  };

  const getRowKey = (record: T): string => {
    if (typeof rowKey === 'function') return rowKey(record);
    return String(record[rowKey]);
  };

  const getSortIcon = (field: string) => {
    if (sort.field !== field) return null;
    return sort.order === 'asc' ? <FiChevronUp className="w-4 h-4" /> : <FiChevronDown className="w-4 h-4" />;
  };

  if (error) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-8 text-center">
        <p className="text-error-500">{error}</p>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-xl shadow-sm overflow-hidden ${className}`}>
      {/* هدر با جستجو و فیلتر */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          {searchable && (
            <div className="relative w-full sm:w-80">
              <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder={searchPlaceholder}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="pr-10"
              />
            </div>
          )}
          {filterable && (
            <TableFilters
              columns={columns}
              filters={filters}
              onFilterChange={handleFilter}
              onClearFilters={clearFilters}
            />
          )}
        </div>
        
        {onExport && (
          <button
            onClick={onExport}
            className="inline-flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-primary-600 border border-gray-300 rounded-lg hover:border-primary-400 transition-colors"
          >
            <FiDownload className="w-4 h-4" />
            خروجی
          </button>
        )}
      </div>

      {/* جدول */}
      <div className="overflow-x-auto">
        <table className={`w-full ${bordered ? 'border border-gray-200' : ''}`}>
          <thead className="bg-gray-50">
            <tr className="text-right">
              {selectable && (
                <th className="w-10 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selectedRowKeys.length === paginatedData.length && paginatedData.length > 0}
                    onChange={(e) => onSelectRow?.(e.target.checked ? paginatedData.map(getRowKey) : [])}
                    className="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
                  />
                </th>
              )}
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`px-4 py-3 text-xs font-medium text-gray-500 ${column.align === 'center' ? 'text-center' : column.align === 'left' ? 'text-left' : 'text-right'}`}
                  style={{ width: column.width }}
                >
                  <div className="flex items-center gap-1">
                    <span>{column.title}</span>
                    {sortable && column.sortable !== false && (
                      <button
                        onClick={() => handleSort(column.key)}
                        className="hover:text-gray-700 transition-colors"
                      >
                        {getSortIcon(column.key)}
                      </button>
                    )}
                  </div>
                </th>
              ))}
              {actions.length > 0 && (
                <th className="px-4 py-3 text-xs font-medium text-gray-500 text-center w-24">
                  عملیات
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0) + (actions.length > 0 ? 1 : 0)} className="px-4 py-12 text-center">
                  <div className="flex justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
                  </div>
                </td>
              </tr>
            ) : paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0) + (actions.length > 0 ? 1 : 0)} className="px-4 py-12 text-center text-gray-500">
                  {emptyText}
                </td>
              </tr>
            ) : (
              paginatedData.map((record, index) => {
                const recordKey = getRowKey(record);
                const isSelected = selectedRowKeys.includes(recordKey);
                
                return (
                  <tr
                    key={recordKey}
                    onClick={() => onRowClick?.(record)}
                    className={`
                      ${hoverable ? 'hover:bg-gray-50' : ''}
                      ${striped && index % 2 === 1 ? 'bg-gray-50/30' : ''}
                      ${onRowClick ? 'cursor-pointer' : ''}
                      transition-colors
                    `}
                  >
                    {selectable && (
                      <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => {
                            const newKeys = e.target.checked
                              ? [...selectedRowKeys, recordKey]
                              : selectedRowKeys.filter(k => k !== recordKey);
                            onSelectRow?.(newKeys);
                          }}
                          className="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
                        />
                      </td>
                    )}
                    {columns.map((column) => (
                      <td
                        key={column.key}
                        className={`px-4 py-3 text-sm ${column.align === 'center' ? 'text-center' : column.align === 'left' ? 'text-left' : 'text-right'}`}
                      >
                        {column.render
                          ? column.render(record[column.field as keyof T], record, index)
                          : record[column.field as keyof T] ?? '-'}
                      </td>
                    ))}
                    {actions.length > 0 && (
                      <td className="px-4 py-3 text-center" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-center gap-1">
                          {actions.map((action) => {
                            if (action.visible && !action.visible(record)) return null;
                            return (
                              <button
                                key={action.key}
                                onClick={() => action.onClick(record)}
                                className={`p-1.5 rounded-lg transition-colors ${
                                  action.danger
                                    ? 'text-gray-400 hover:text-error-500 hover:bg-error-50'
                                    : 'text-gray-400 hover:text-primary-600 hover:bg-primary-50'
                                }`}
                                title={action.label}
                              >
                                {action.icon || action.label}
                              </button>
                            );
                          })}
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* صفحه‌بندی */}
      {pagination && totalItems > 0 && (
        <TablePagination
          current={currentPage}
          pageSize={pageSize}
          total={totalItems}
          pageSizeOptions={pageSizeOptions}
          onChange={handlePageChange}
          showSizeChanger={true}
        />
      )}
    </div>
  );
}