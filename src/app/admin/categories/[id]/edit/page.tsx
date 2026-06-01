// src/app/admin/categories/edit/[id]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import ImageUpload from '@/src/components/ui/FileUpload/ImageUpload';
import type { UploadedFile } from '@/src/components/ui/FileUpload/types';
import Input from '@/src/components/ui/Input';
import Button from '@/src/components/ui/Button';
import CustomSelect from '@/src/components/ui/CustomSelect';
import { categoriesData, getMainCategories } from '@/src/data/admin/categories/categories';

interface CategoryFormData {
  name: string;
  image: string;
  parentId?: string;
  status: 'active' | 'inactive';
}

export default function EditCategoryPage() {
  const router = useRouter();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<CategoryFormData>({
    name: '',
    image: '',
    parentId: '',
    status: 'active',
  });
  const [imageFile, setImageFile] = useState<UploadedFile[]>([]);
  
  const mainCategories = getMainCategories().filter(cat => cat.value !== id);

  // بارگذاری اطلاعات دسته‌بندی
  useEffect(() => {
    const category = categoriesData.find(cat => cat.id === id);
    if (category) {
      setFormData({
        name: category.name,
        image: category.image,
        parentId: category.parentId || '',
        status: category.status,
      });
      setImageFile([{ id: category.id, url: category.image, order: 0 }]);
    }
  }, [id]);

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
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Edit Category:', { id, ...formData });
    setLoading(false);
    router.push('/admin/categories');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">ویرایش دسته‌بندی</h1>
        <p className="text-gray-500 mt-1">
          {formData.parentId ? 'ویرایش زیردسته' : 'ویرایش دسته‌بندی اصلی'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6 space-y-6">
        {/* نام دسته‌بندی */}
        <Input
          label="نام دسته‌بندی"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="مثال: الکترونیک / لپ‌تاپ"
          required
        />

        {/* انتخاب دسته والد (برای زیردسته) - غیرفعال برای دسته‌هایی که زیردسته دارند */}
        <CustomSelect
          label="نوع دسته‌بندی"
          value={formData.parentId || ''}
          onChange={(value) => setFormData({ ...formData, parentId: value })}
          options={[
            { label: 'دسته‌بندی اصلی', value: '' },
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
            ذخیره تغییرات
          </Button>
        </div>
      </form>
    </div>
  );
}