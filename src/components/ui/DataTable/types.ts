// src/components/ui/DataTable/types.ts

export interface Column<T = any> {
  key: string;
  title: string;
  field?: keyof T;
  render?: (value: any, record: T, index: number) => React.ReactNode;
  sortable?: boolean;
  filterable?: boolean;
  filterType?: 'text' | 'select' | 'date' | 'number';
  filterOptions?: { label: string; value: string }[];
  width?: string | number;
  align?: 'right' | 'left' | 'center';
  className?: string;
}

export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterState {
  [key: string]: string | number | boolean | null;
}

export interface SortState {
  field: string;
  order: 'asc' | 'desc';
}

export interface DataTableProps<T = any> {
  // داده‌ها
  data: T[];
  columns: Column<T>[];
  
  // کلیدهای اصلی
  rowKey: keyof T | ((record: T) => string);
  
  // وضعیت‌ها
  loading?: boolean;
  error?: string | null;
  
  // قابلیت‌ها
  searchable?: boolean;
  searchPlaceholder?: string;
  searchFields?: (keyof T)[];
  
  // فیلترها
  filterable?: boolean;
  filters?: FilterState;
  onFilterChange?: (filters: FilterState) => void;
  
  // مرتب‌سازی
  sortable?: boolean;
  defaultSort?: SortState;
  onSortChange?: (sort: SortState) => void;
  
  // صفحه‌بندی
  pagination?: boolean;
  pageSize?: number;
  pageSizeOptions?: number[];
  currentPage?: number;
  totalItems?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
  
  // انتخاب ردیف‌ها
  selectable?: boolean;
  selectedRowKeys?: string[];
  onSelectRow?: (keys: string[]) => void;
  onSelectAll?: (selected: boolean) => void;
  
  // اقدامات
  actions?: {
    key: string;
    label: string;
    icon?: React.ReactNode;
    onClick: (record: T) => void;
    visible?: (record: T) => boolean;
    danger?: boolean;
  }[];
  
  // ظاهر
  bordered?: boolean;
  striped?: boolean;
  hoverable?: boolean;
  emptyText?: string;
  className?: string;
  
  // رویدادها
  onRowClick?: (record: T) => void;
  onExport?: () => void;
}

export interface TablePaginationProps {
  current: number;
  pageSize: number;
  total: number;
  pageSizeOptions?: number[];
  onChange: (page: number, pageSize: number) => void;
  showSizeChanger?: boolean;
  showTotal?: boolean;
}