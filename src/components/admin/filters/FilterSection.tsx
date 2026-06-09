// src/components/admin/filters/FilterSection.tsx
'use client';

import { ReactNode } from 'react';
import Button from '@/src/components/ui/Button';

interface FilterSectionProps {
  children: ReactNode;
  onClear?: () => void;
  clearButtonText?: string;
  className?: string;
}

export default function FilterSection({ 
  children, 
  onClear, 
  clearButtonText = 'پاک کردن فیلترها',
  className = '' 
}: FilterSectionProps) {
  return (
    <div className={`bg-white rounded-xl shadow-sm p-4 ${className}`}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {children}
        {onClear && (
          <Button variant="outline" onClick={onClear}>
            {clearButtonText}
          </Button>
        )}
      </div>
    </div>
  );
}