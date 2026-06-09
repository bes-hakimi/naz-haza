// src/app/admin/categories/add/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiTag } from 'react-icons/fi';
import ImageUpload from '@/src/components/ui/FileUpload/ImageUpload';
import type { UploadedFile } from '@/src/components/ui/FileUpload/types';
import Input from '@/src/components/ui/Input';
import Button from '@/src/components/ui/Button';
import CustomSelect from '@/src/components/ui/CustomSelect';
import PageHeader from '@/src/components/admin/page-header/PageHeader';
import { getMainCategories } from '@/src/data/admin/categories/categories';

interface CategoryFormData {
  name: string;
  image: string;
  parentId?: string;
  status: 'active' | 'inactive';
}

export default function AddCategoryPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<CategoryFormData>({
    name: '',
    image: '',
    parentId: '',
    status: 'active',
  });
  const [imageFile, setImageFile] = useState<UploadedFile[]>([]);
  
  const mainCategories = getMainCategories();

  const handleImageChange = (files: UploadedFile[]) => {
    setImageFile(files);
    if (files[0]?.url) {
      setFormData({ ...formData, image: files[0].url });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      alert('لطفاً نام دسته‌بندی را وارد کنید');
      return;
    }
    
    if (!formData.image) {
      alert('لطفاً عکس دسته‌بندی را آپلود کنید');
      return;
    }

    setLoading(true);
    // شبیه‌سازی ذخیره در سرور
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('New Category:', formData);
    setLoading(false);
    router.push('/admin/categories');
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* PageHeader */}
      <PageHeader
        title="افزودن دسته‌بندی جدید"
        description={formData.parentId ? 'افزودن زیردسته جدید' : 'افزودن دسته‌بندی اصلی جدید'}
        icon={<FiTag className="w-5 h-5" />}
        breadcrumbs={[
          { label: 'داشبورد', href: '/admin/dashboard' },
          { label: 'دسته‌بندی‌ها', href: '/admin/categories' },
          { label: 'افزودن دسته‌بندی' }
        ]}
      />

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6 space-y-6">
        {/* نام دسته‌بندی */}
        <Input
          label="نام دسته‌بندی"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="مثال: الکترونیک / لپ‌تاپ"
          required
        />

        {/* انتخاب دسته والد (برای زیردسته) */}
        <CustomSelect
          label="نوع دسته‌بندی"
          value={formData.parentId || ''}
          onChange={(value) => setFormData({ ...formData, parentId: value })}
          options={[
            { label: 'دسته‌بندی اصلی (بدون والد)', value: '' },
            ...mainCategories,
          ]}
        />

        {/* آپلود عکس */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            عکس دسته‌بندی <span className="text-error-500">*</span>
          </label>
          <ImageUpload
            files={imageFile}
            onChange={handleImageChange}
            config={{
              maxFiles: 1,
              maxSize: 2,
              multiple: false,
              allowMainSelection: false,
            }}
            variant="compact"
            aspectRatio="square"
          />
          <p className="text-xs text-gray-400 mt-1">
            سایز پیشنهادی: ۵۰۰x۵۰۰ پیکسل
          </p>
        </div>

        {/* وضعیت */}
        <CustomSelect
          label="وضعیت"
          value={formData.status}
          onChange={(value) => setFormData({ ...formData, status: value as 'active' | 'inactive' })}
          options={[
            { label: 'فعال', value: 'active' },
            { label: 'غیرفعال', value: 'inactive' },
          ]}
        />

        {/* دکمه‌ها */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button type="button" variant="ghost" onClick={() => router.back()}>
            انصراف
          </Button>
          <Button type="submit" variant="primary" loading={loading}>
            افزودن دسته‌بندی
          </Button>
        </div>
      </form>
    </div>
  );
}