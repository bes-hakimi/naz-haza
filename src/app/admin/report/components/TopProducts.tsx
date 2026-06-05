// src/app/admin/reports/components/TopProducts.tsx
'use client';

import { TopProduct } from '@/src/types/admin/report/report';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

interface TopProductsProps {
  products: TopProduct[];
  formatCurrency: (amount: number) => string;
}

export default function TopProducts({ products, formatCurrency }: TopProductsProps) {
  const maxSales = products[0]?.sales || 1;

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4">Top Products</h3>
      <div className="space-y-4">
        {products.map((product, index) => (
          <div key={product.id}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-gray-400">#{index + 1}</span>
                <span className="text-sm font-medium text-gray-800">{product.name}</span>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-gray-800">{product.sales} units</p>
                  {product.growth > 0 ? (
                    <FiTrendingUp className="w-3 h-3 text-success-500" />
                  ) : (
                    <FiTrendingDown className="w-3 h-3 text-error-500" />
                  )}
                  <span className={`text-xs ${product.growth > 0 ? 'text-success-600' : 'text-error-600'}`}>
                    {Math.abs(product.growth)}%
                  </span>
                </div>
                <p className="text-xs text-gray-500">{formatCurrency(product.revenue)}</p>
              </div>
            </div>
            <div className="relative h-1 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="absolute top-0 right-0 h-full bg-linear-to-l from-primary-500 to-secondary-500 rounded-full transition-all duration-500"
                style={{ width: `${(product.sales / maxSales) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}