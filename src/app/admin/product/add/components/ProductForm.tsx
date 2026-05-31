// src/app/admin/product/add/components/ProductForm.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ProductFormData, ValidationError } from '@/src/types/admin/product/add';
import { initialProductData, categoriesData, tagsData, brandsData } from '@/src/data/admin/product/add';
import ProductVariants from './ProductVariants';
import ProductSpecifications from './ProductSpecifications';
import ProductSEO from './ProductSEO';
import ImageUpload from '@/src/components/ui/FileUpload/ImageUpload';
import type { UploadedFile } from '@/src/components/ui/FileUpload/types';
import Input from '@/src/components/ui/Input';
import Textarea from '@/src/components/ui/Textarea';
import Button from '@/src/components/ui/Button';
import CustomSelect from '@/src/components/ui/CustomSelect';
import CustomCheckbox from '@/src/components/ui/CustomCheckbox';

type TabType = 'general' | 'images' | 'variants' | 'specifications' | 'seo';

// تعریف تایپ برای تب‌ها
interface Tab {
  id: TabType;
  label: string;
  badge?: number;
}

export default function ProductForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<ProductFormData>(initialProductData);
  const [activeTab, setActiveTab] = useState<TabType>('general');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<ValidationError[]>([]);

  const updateField = <K extends keyof ProductFormData>(
    field: K,
    value: ProductFormData[K]
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // پاک کردن خطای مربوط به این فیلد
    setErrors(prev => prev.filter(e => e.field !== field));
  };

  const validateForm = (): boolean => {
    const newErrors: ValidationError[] = [];

    if (!formData.title.trim()) {
      newErrors.push({ field: 'title', message: 'عنوان محصول الزامی است' });
    }
    if (formData.price <= 0) {
      newErrors.push({ field: 'price', message: 'قیمت محصول باید بیشتر از ۰ باشد' });
    }
    if (!formData.sku.trim()) {
      newErrors.push({ field: 'sku', message: 'کد انبار (SKU) الزامی است' });
    }
    if (formData.categories.length === 0) {
      newErrors.push({ field: 'categories', message: 'حداقل یک دسته‌بندی انتخاب کنید' });
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  // تابع آپلود به سرور (در صورت نیاز)
  const handleUpload = async (files: File[]): Promise<UploadedFile[]> => {
    // TODO: آپلود واقعی به سرور
    // const formData = new FormData();
    // files.forEach(file => formData.append('files', file));
    // const response = await fetch('/api/upload', { method: 'POST', body: formData });
    // const data = await response.json();
    // return data.files;
    
    // برای حال حاضر، آپلود محلی
    return files.map((file, index) => ({
      id: `${Date.now()}_${index}`,
      url: URL.createObjectURL(file),
      file: file,
      isMain: formData.images.length === 0 && index === 0,
      order: formData.images.length + index,
      name: file.name,
      size: file.size,
      type: file.type,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      // اسکرول به اولین خطا
      const firstError = document.querySelector('.error-field');
      firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setLoading(true);
    
    // شبیه‌سازی ارسال به سرور
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Product Data:', formData);
    // TODO: ارسال به API
    
    setLoading(false);
    router.push('/admin/products');
  };

  // تعریف تب‌ها با تایپ صحیح
  const tabs: Tab[] = [
    { id: 'general', label: 'اطلاعات عمومی' },
    { id: 'images', label: 'تصاویر' },
    { id: 'variants', label: 'تنوع‌ها', badge: formData.variants.length },
    { id: 'specifications', label: 'مشخصات', badge: formData.specifications.length },
    { id: 'seo', label: 'سئو' },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* تب‌ها */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex overflow-x-auto border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`
                relative px-6 py-3 text-sm font-medium whitespace-nowrap transition-all
                ${activeTab === tab.id
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:text-gray-800'
                }
              `}
            >
              {tab.label}
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className="mr-2 px-1.5 py-0.5 text-xs bg-primary-100 text-primary-700 rounded-full">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="p-6">
          {/* تب اطلاعات عمومی */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4 lg:col-span-2">
                  <Input
                    label="عنوان محصول"
                    value={formData.title}
                    onChange={(e) => updateField('title', e.target.value)}
                    placeholder="مثال: گوشی موبایل آیفون ۱۴ پرو"
                    className={errors.some(e => e.field === 'title') ? 'error-field' : ''}
                  />
                  {errors.some(e => e.field === 'title') && (
                    <p className="text-sm text-error-500 mt-1">
                      {errors.find(e => e.field === 'title')?.message}
                    </p>
                  )}
                </div>

                <div className="lg:col-span-2">
                  <Textarea
                    label="توضیحات کوتاه"
                    value={formData.shortDescription}
                    onChange={(e) => updateField('shortDescription', e.target.value)}
                    placeholder="توضیح مختصری از محصول (حداکثر ۲۰۰ کاراکتر)"
                    rows={3}
                  />
                </div>

                <div className="lg:col-span-2">
                  <Textarea
                    label="توضیحات کامل"
                    value={formData.description}
                    onChange={(e) => updateField('description', e.target.value)}
                    placeholder="توضیحات کامل محصول، ویژگی‌ها، نکات مهم و ..."
                    rows={8}
                  />
                </div>

                <div>
                  <Input
                    label="قیمت ($)"
                    type="number"
                    value={formData.price}
                    onChange={(e) => updateField('price', Number(e.target.value))}
                    placeholder="۰"
                    className={errors.some(e => e.field === 'price') ? 'error-field' : ''}
                  />
                  {errors.some(e => e.field === 'price') && (
                    <p className="text-sm text-error-500 mt-1">
                      {errors.find(e => e.field === 'price')?.message}
                    </p>
                  )}
                </div>

                <div>
                  <Input
                    label="قیمت قبل از تخفیف ($)"
                    type="number"
                    value={formData.comparePrice || ''}
                    onChange={(e) => updateField('comparePrice', e.target.value ? Number(e.target.value) : undefined)}
                    placeholder="اختیاری"
                  />
                </div>

                <div>
                  <Input
                    label="کد انبار (SKU)"
                    value={formData.sku}
                    onChange={(e) => updateField('sku', e.target.value)}
                    placeholder="مثال: SKU-001"
                    className={errors.some(e => e.field === 'sku') ? 'error-field' : ''}
                  />
                  {errors.some(e => e.field === 'sku') && (
                    <p className="text-sm text-error-500 mt-1">
                      {errors.find(e => e.field === 'sku')?.message}
                    </p>
                  )}
                </div>

                <div>
                  <Input
                    label="موجودی"
                    type="number"
                    value={formData.stock}
                    onChange={(e) => updateField('stock', Number(e.target.value))}
                    placeholder="۰"
                  />
                </div>

                <div>
                  <CustomSelect
                    label="وضعیت"
                    value={formData.status}
                    onChange={(value) => updateField('status', value as any)}
                    options={[
                      { label: 'پیش‌نویس', value: 'draft' },
                      { label: 'منتشر شده', value: 'published' },
                      { label: 'بایگانی شده', value: 'archived' },
                    ]}
                  />
                </div>

                <div>
                  <CustomSelect
                    label="برند"
                    value={formData.brand || ''}
                    onChange={(value) => updateField('brand', value || undefined)}
                    options={[
                      { label: 'انتخاب برند', value: '' },
                      ...brandsData.map(b => ({ label: b.name, value: b.id })),
                    ]}
                  />
                </div>

                <div className="lg:col-span-2">
                  <CustomSelect
                    label="دسته‌بندی‌ها"
                    value={formData.categories[0] || ''}
                    onChange={(value) => updateField('categories', [value])}
                    options={categoriesData.map(c => ({ label: c.name, value: c.id }))}
                  />
                  {errors.some(e => e.field === 'categories') && (
                    <p className="text-sm text-error-500 mt-1">
                      {errors.find(e => e.field === 'categories')?.message}
                    </p>
                  )}
                </div>

                <div className="lg:col-span-2">
                  <CustomSelect
                    label="برچسب‌ها"
                    value={formData.tags[0] || ''}
                    onChange={(value) => updateField('tags', [value])}
                    options={tagsData.map(t => ({ label: t.name, value: t.id }))}
                  />
                </div>

                <div>
                  <CustomCheckbox
                    label="محصول ویژه"
                    checked={formData.featured}
                    onChange={(checked) => updateField('featured', checked)}
                  />
                </div>

                <div>
                  <CustomCheckbox
                    label="امکان سفارش در صورت عدم موجودی"
                    checked={formData.allowBackorder}
                    onChange={(checked) => updateField('allowBackorder', checked)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* تب تصاویر - استفاده از کامپوننت سراسری ImageUpload */}
          {activeTab === 'images' && (
            <div className="space-y-4">
              <ImageUpload
                files={formData.images}
                onChange={(files: UploadedFile[]) => updateField('images', files)}
                onUpload={handleUpload}
                label="تصاویر محصول"
                description="تصاویر با کیفیت از محصول آپلود کنید. اولین تصویر به عنوان تصویر اصلی نمایش داده می‌شود."
                config={{
                  maxFiles: 10,
                  maxSize: 5,
                  acceptedTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'],
                  multiple: true,
                  allowMainSelection: true,
                }}
                variant="default"
                aspectRatio="square"
              />
              
              {/* راهنمای تصاویر */}
              {formData.images.length === 0 && (
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-sm text-blue-800">
                    💡 نکته: تصاویر با کیفیت و متنوع می‌توانند نرخ فروش را تا ۳۰٪ افزایش دهند.
                    حداقل ۳ تصویر با کیفیت از زوایای مختلف آپلود کنید.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* تب تنوع‌ها */}
          {activeTab === 'variants' && (
            <ProductVariants
              variants={formData.variants}
              onChange={(variants) => updateField('variants', variants)}
            />
          )}

          {/* تب مشخصات */}
          {activeTab === 'specifications' && (
            <ProductSpecifications
              specifications={formData.specifications}
              onChange={(specifications) => updateField('specifications', specifications)}
            />
          )}

          {/* تب سئو */}
          {activeTab === 'seo' && (
            <ProductSEO
              seo={formData.seo}
              productTitle={formData.title}
              onChange={(seo) => updateField('seo', seo)}
            />
          )}
        </div>
      </div>

      {/* دکمه‌های اقدام */}
      <div className="flex justify-end gap-3 sticky bottom-0 bg-gray-50 p-4 -m-6 mt-0 rounded-b-xl border-t">
        <Button
          type="button"
          variant="ghost"
          onClick={() => router.back()}
        >
          انصراف
        </Button>
        <Button
          type="submit"
          variant="primary"
          loading={loading}
        >
          ذخیره محصول
        </Button>
      </div>
    </form>
  );
}