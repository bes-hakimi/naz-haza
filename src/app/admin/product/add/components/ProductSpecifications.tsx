
'use client';

import { FiPlus, FiTrash2 } from 'react-icons/fi';
import { ProductSpecification } from '@/src/types/admin/product/add';
import Input from '@/src/components/ui/Input';

interface ProductSpecificationsProps {
  specifications: ProductSpecification[];
  onChange: (specifications: ProductSpecification[]) => void;
}

export default function ProductSpecifications({ specifications, onChange }: ProductSpecificationsProps) {
  const addSpecification = () => {
    const newSpec: ProductSpecification = {
      id: Date.now().toString(),
      name: '',
      value: '',
    };
    onChange([...specifications, newSpec]);
  };

  const updateSpecification = (id: string, updates: Partial<ProductSpecification>) => {
    onChange(
      specifications.map(spec =>
        spec.id === id ? { ...spec, ...updates } : spec
      )
    );
  };

  const deleteSpecification = (id: string) => {
    onChange(specifications.filter(spec => spec.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            مشخصات فنی
          </label>
          <p className="text-xs text-gray-500">
            مشخصات کلیدی محصول مانند برند، مدل، ابعاد و ...
          </p>
        </div>
        <button
          type="button"
          onClick={addSpecification}
          className="inline-flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700"
        >
          <FiPlus className="w-4 h-4" />
          افزودن مشخصه
        </button>
      </div>

      {specifications.length === 0 ? (
        <div className="text-center py-6 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-500">هیچ مشخصه‌ای اضافه نشده است</p>
        </div>
      ) : (
        <div className="space-y-3">
          {specifications.map((spec) => (
            <div key={spec.id} className="flex gap-3 items-start">
              <div className="flex-1">
                <Input
                  value={spec.name}
                  onChange={(e) => updateSpecification(spec.id, { name: e.target.value })}
                  placeholder="مشخصه (مثال: برند)"
                  className="w-full"
                />
              </div>
              <div className="flex-1">
                <Input
                  value={spec.value}
                  onChange={(e) => updateSpecification(spec.id, { value: e.target.value })}
                  placeholder="مقدار (مثال: اپل)"
                  className="w-full"
                />
              </div>
              <button
                onClick={() => deleteSpecification(spec.id)}
                className="p-2 text-gray-400 hover:text-error-500 transition-colors"
              >
                <FiTrash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* نمایش پیش‌نمایش مشخصات */}
      {specifications.length > 0 && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <p className="text-xs font-medium text-gray-700 mb-2">پیش‌نمایش مشخصات:</p>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {specifications.map((spec) => (
              spec.name && spec.value && (
                <div key={spec.id} className="flex">
                  <span className="text-gray-600 ml-2">{spec.name}:</span>
                  <span className="text-gray-800">{spec.value}</span>
                </div>
              )
            ))}
          </div>
        </div>
      )}
    </div>
  );
}