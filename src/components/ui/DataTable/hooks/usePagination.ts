
import { useState, useCallback, useMemo } from 'react';

interface UsePaginationProps {
  initialPage?: number;
  initialPageSize?: number;
  pageSizeOptions?: number[];
  total?: number;
}

export function usePagination({
  initialPage = 1,
  initialPageSize = 10,
  pageSizeOptions = [10, 20, 50, 100],
  total = 0,
}: UsePaginationProps = {}) {
  const [current, setCurrent] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const totalPages = useMemo(() => Math.ceil(total / pageSize), [total, pageSize]);

  const goToPage = useCallback((page: number) => {
    const targetPage = Math.max(1, Math.min(page, totalPages));
    setCurrent(targetPage);
  }, [totalPages]);

  const changePageSize = useCallback((size: number) => {
    setPageSize(size);
    setCurrent(1);
  }, []);

  const nextPage = useCallback(() => {
    if (current < totalPages) {
      setCurrent(current + 1);
    }
  }, [current, totalPages]);

  const prevPage = useCallback(() => {
    if (current > 1) {
      setCurrent(current - 1);
    }
  }, [current]);

  const getPaginatedData = useCallback(<T,>(data: T[]) => {
    const start = (current - 1) * pageSize;
    const end = start + pageSize;
    return data.slice(start, end);
  }, [current, pageSize]);

  return {
    current,
    pageSize,
    totalPages,
    pageSizeOptions,
    goToPage,
    changePageSize,
    nextPage,
    prevPage,
    getPaginatedData,
  };
}