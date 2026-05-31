
'use client';

import { useState } from 'react';
import { ProductSEO as ProductSEOType } from '@/src/types/admin/product/add';
import Input from '@/src/components/ui/Input';
import Textarea from '@/src/components/ui/Textarea';

interface ProductSEOProps {
  seo: ProductSEOType;
  productTitle: string;
  onChange: (seo: ProductSEOType) => void;
}

export default function ProductSEO({ seo, productTitle, onChange }: ProductSEOProps) {
  const [slugPreview, setSlugPreview] = useState(seo.slug);

  const generateSlug = () => {
    const slug = productTitle
      .toLowerCase()
      .replace(/[^\w\u0600-\u06FF\s]/g, '')
      .replace(/\s+/g, '-');
    onChange({ ...seo, slug });
    setSlugPreview(slug);
  };

  const updateSEO = (key: keyof ProductSEOType, value: any) => {
    onChange({ ...seo, [key]: value });
  };

  const updateKeywords = (value: string) => {
    const keywords = value.split(',').map(k => k.trim()).filter(k => k);
    updateSEO('metaKeywords', keywords);
  };

  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-medium text-gray-800 mb-3">بهینه‌سازی موتور جستجو (SEO)</h4>
        <p className="text-xs text-gray-500 mb-4">
          این تنظیمات به دیده شدن محصول در موتورهای جستجو کمک می‌کند
        </p>
      </div>

      <div className="space-y-4">
        {/* Slug */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            آدرس یکتا (Slug)
          </label>
          <div className="flex gap-2">
            <div className="flex-1">
              <Input
                value={seo.slug}
                onChange={(e) => updateSEO('slug', e.target.value)}
                placeholder="آدرس محصول"
                className="w-full"
              />
            </div>
            <button
              type="button"
              onClick={generateSlug}
              className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              تولید خودکار
            </button>
          </div>
          {slugPreview && (
            <p className="text-xs text-gray-500 mt-1">
              آدرس: yourdomain.com/products/{slugPreview}
            </p>
          )}
        </div>

        {/* Meta Title */}
        <div>
          <Input
            label="عنوان سئو (Meta Title)"
            value={seo.metaTitle}
            onChange={(e) => updateSEO('metaTitle', e.target.value)}
            placeholder={`${productTitle} | فروشگاه شما`}
          />
          <div className="flex justify-end mt-1">
            <span className="text-xs text-gray-400">
              {seo.metaTitle.length}/60 کاراکتر
            </span>
          </div>
        </div>

        {/* Meta Description */}
        <div>
          <Textarea
            label="توضیحات سئو (Meta Description)"
            value={seo.metaDescription}
            onChange={(e) => updateSEO('metaDescription', e.target.value)}
            placeholder="توضیح مختصری از محصول برای موتورهای جستجو..."
            rows={3}
          />
          <div className="flex justify-end mt-1">
            <span className="text-xs text-gray-400">
              {seo.metaDescription.length}/160 کاراکتر
            </span>
          </div>
        </div>

        {/* Meta Keywords */}
        <div>
          <Input
            label="کلمات کلیدی"
            value={seo.metaKeywords.join(', ')}
            onChange={(e) => updateKeywords(e.target.value)}
            placeholder="کلمه کلیدی ۱, کلمه کلیدی ۲, کلمه کلیدی ۳"
          />
          <p className="text-xs text-gray-500 mt-1">
            کلمات کلیدی را با کاما از هم جدا کنید
          </p>
        </div>

        {/* Preview */}
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <p className="text-xs font-medium text-gray-700 mb-2">پیش‌نمایش در گوگل:</p>
          <div className="space-y-1">
            <p className="text-sm text-link-500 font-medium">
              {seo.metaTitle || productTitle || 'عنوان محصول'}
            </p>
            <p className="text-xs text-success-600">
              yourdomain.com/products/{seo.slug || slugPreview || 'product-slug'}
            </p>
            <p className="text-xs text-gray-600">
              {seo.metaDescription || 'توضیحات محصول در اینجا نمایش داده می‌شود...'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}