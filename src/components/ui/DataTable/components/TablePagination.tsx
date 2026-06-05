
'use client';

import { FiChevronRight, FiChevronLeft, FiChevronsRight, FiChevronsLeft } from 'react-icons/fi';
import CustomSelect from '../../CustomSelect';

interface TablePaginationProps {
  current: number;
  pageSize: number;
  total: number;
  pageSizeOptions?: number[];
  onChange: (page: number, pageSize: number) => void;
  showSizeChanger?: boolean;
}

export default function TablePagination({
  current,
  pageSize,
  total,
  pageSizeOptions = [10, 20, 50, 100],
  onChange,
  showSizeChanger = true,
}: TablePaginationProps) {
  const totalPages = Math.ceil(total / pageSize);
  const startIndex = (current - 1) * pageSize + 1;
  const endIndex = Math.min(current * pageSize, total);

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (current <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (current >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = current - 1; i <= current + 1; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-gray-200">
      <div className="text-sm text-gray-500">
        نمایش {startIndex} تا {endIndex} از {total} مورد
      </div>

      <div className="flex items-center gap-2">
        {showSizeChanger && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">تعداد در صفحه:</span>
            <CustomSelect
              value={pageSize.toString()}
              onChange={(value) => onChange(1, Number(value))}
              options={pageSizeOptions.map(opt => ({ label: opt.toString(), value: opt.toString() }))}
              className="w-24"
            />
          </div>
        )}

        <div className="flex items-center gap-1">
          <button
            onClick={() => onChange(1, pageSize)}
            disabled={current === 1}
            className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <FiChevronsRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onChange(current - 1, pageSize)}
            disabled={current === 1}
            className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <FiChevronRight className="w-4 h-4" />
          </button>

          {getPageNumbers().map((page, index) => (
            <button
              key={index}
              onClick={() => typeof page === 'number' && onChange(page, pageSize)}
              className={`min-w-8 h-8 px-2 rounded-lg text-sm transition-colors ${
                page === current
                  ? 'bg-primary-500 text-white'
                  : page === '...'
                  ? 'cursor-default hover:bg-transparent'
                  : 'hover:bg-gray-100 text-gray-700'
              }`}
              disabled={page === '...'}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => onChange(current + 1, pageSize)}
            disabled={current === totalPages}
            className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <FiChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => onChange(totalPages, pageSize)}
            disabled={current === totalPages}
            className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <FiChevronsLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}