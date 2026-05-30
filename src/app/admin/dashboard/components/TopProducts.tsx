// src/app/admin/dashboard/components/TopProducts.tsx
'use client';

import { ProductItem } from '@/src/types/admin/dashboard';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

interface TopProductsProps {
  products: ProductItem[];
}

export default function TopProducts({ products }: TopProductsProps) {
  const formatPrice = (price: number) => {
    return price.toLocaleString('fa-IR') + ' تومان';
  };

  const formatRevenue = (revenue: number) => {
    return (revenue / 1000000).toFixed(1) + 'M';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4">محصولات پرفروش</h3>
      
      <div className="space-y-4">
        {products.map((product, index) => (
          <div key={product.id} className="group">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 flex items-center justify-center">
                  <span className={`text-sm font-bold ${index < 3 ? 'text-secondary-500' : 'text-gray-400'}`}>
                    #{index + 1}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800 group-hover:text-primary-600 transition-colors">
                    {product.name}
                  </p>
                  <p className="text-xs text-gray-400">{formatPrice(product.price)}</p>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-800">{product.sales} عدد</p>
                <div className="flex items-center gap-1 mt-1">
                  {product.growth > 0 ? (
                    <FiTrendingUp className="w-3 h-3 text-success-500" />
                  ) : (
                    <FiTrendingDown className="w-3 h-3 text-error-500" />
                  )}
                  <span className={`text-xs ${product.growth > 0 ? 'text-success-600' : 'text-error-600'}`}>
                    {Math.abs(product.growth)}%
                  </span>
                </div>
              </div>
            </div>
            
            <div className="relative h-1 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="absolute top-0 right-0 h-full bg-linear-to-l from-primary-500 to-secondary-500 rounded-full transition-all duration-500"
                style={{ width: `${(product.sales / products[0].sales) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">مجموع درآمد</span>
          <span className="font-semibold text-gray-800">
            {formatRevenue(products.reduce((sum, p) => sum + p.revenue, 0))} تومان
          </span>
        </div>
      </div>
    </div>
  );
}