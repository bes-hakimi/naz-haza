
'use client';

import { useState } from 'react';
import { FiPlus, FiTrash2, FiCopy, FiChevronDown } from 'react-icons/fi';
import { ProductVariant } from '@/src/types/admin/product/add';
import Button from '@/src/components/ui/Button';
import Input from '@/src/components/ui/Input';

interface ProductVariantsProps {
  variants: ProductVariant[];
  onChange: (variants: ProductVariant[]) => void;
}

export default function ProductVariants({ variants, onChange }: ProductVariantsProps) {
  const [expandedVariant, setExpandedVariant] = useState<string | null>(null);

  const addVariant = () => {
    const newVariant: ProductVariant = {
      id: Date.now().toString(),
      name: 'تنوع جدید',
      sku: '',
      price: 0,
      stock: 0,
      attributes: {},
    };
    onChange([...variants, newVariant]);
    setExpandedVariant(newVariant.id);
  };

  const updateVariant = (id: string, updates: Partial<ProductVariant>) => {
    onChange(
      variants.map(variant =>
        variant.id === id ? { ...variant, ...updates } : variant
      )
    );
  };

  const deleteVariant = (id: string) => {
    onChange(variants.filter(variant => variant.id !== id));
  };

  const duplicateVariant = (variant: ProductVariant) => {
    const newVariant = {
      ...variant,
      id: Date.now().toString(),
      sku: `${variant.sku}-copy`,
      name: `${variant.name} (کپی)`,
    };
    onChange([...variants, newVariant]);
  };

  const addAttribute = (variantId: string, key: string, value: string) => {
    updateVariant(variantId, {
      attributes: { ...variants.find(v => v.id === variantId)?.attributes, [key]: value },
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            تنوع‌های محصول
          </label>
          <p className="text-xs text-gray-500">
            مانند سایز، رنگ، مدل و ...
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={addVariant}>
          <FiPlus className="ml-1 w-4 h-4" />
          افزودن تنوع
        </Button>
      </div>

      {variants.length === 0 ? (
        <div className="text-center py-8 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-500">هنوز تنوعی اضافه نشده است</p>
          <button
            onClick={addVariant}
            className="mt-2 text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            افزودن اولین تنوع
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {variants.map((variant) => (
            <div
              key={variant.id}
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              <div
                className="flex items-center justify-between p-4 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => setExpandedVariant(expandedVariant === variant.id ? null : variant.id)}
              >
                <div className="flex items-center gap-3">
                  <FiChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform ${
                      expandedVariant === variant.id ? 'rotate-180' : ''
                    }`}
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-800">{variant.name}</p>
                    <p className="text-xs text-gray-500">SKU: {variant.sku || 'تعیین نشده'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      duplicateVariant(variant);
                    }}
                    className="p-1.5 text-gray-400 hover:text-primary-600 transition-colors"
                  >
                    <FiCopy className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteVariant(variant.id);
                    }}
                    className="p-1.5 text-gray-400 hover:text-error-600 transition-colors"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {expandedVariant === variant.id && (
                <div className="p-4 space-y-4 border-t border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="نام تنوع"
                      value={variant.name}
                      onChange={(e) => updateVariant(variant.id, { name: e.target.value })}
                      placeholder="مثال: قرمز - سایز M"
                    />
                    <Input
                      label="SKU"
                      value={variant.sku}
                      onChange={(e) => updateVariant(variant.id, { sku: e.target.value })}
                      placeholder="کد انبار"
                    />
                    <Input
                      label="قیمت ($)"
                      type="number"
                      value={variant.price}
                      onChange={(e) => updateVariant(variant.id, { price: Number(e.target.value) })}
                      placeholder="۰"
                    />
                    <Input
                      label="موجودی"
                      type="number"
                      value={variant.stock}
                      onChange={(e) => updateVariant(variant.id, { stock: Number(e.target.value) })}
                      placeholder="۰"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      مشخصات تنوع
                    </label>
                    <div className="space-y-2">
                      {Object.entries(variant.attributes).map(([key, value]) => (
                        <div key={key} className="flex gap-2">
                          <Input
                            value={key}
                            placeholder="ویژگی"
                            className="flex-1"
                          />
                          <Input
                            value={value}
                            placeholder="مقدار"
                            className="flex-1"
                          />
                          <button
                            onClick={() => {
                              const newAttributes = { ...variant.attributes };
                              delete newAttributes[key];
                              updateVariant(variant.id, { attributes: newAttributes });
                            }}
                            className="p-2 text-error-500 hover:bg-error-50 rounded-lg"
                          >
                            <FiTrash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={() => addAttribute(variant.id, '', '')}
                        className="text-sm text-primary-600 hover:text-primary-700"
                      >
                        + افزودن ویژگی
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}