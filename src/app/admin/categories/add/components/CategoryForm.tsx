
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CategoryFormData } from '@/src/types/admin/categories/category';
import Input from '@/src/components/ui/Input';
import Textarea from '@/src/components/ui/Textarea';
import Button from '@/src/components/ui/Button';
import CustomSelect from '@/src/components/ui/CustomSelect';

interface CategoryFormProps {
  initialData?: Partial<CategoryFormData>;
  isEdit?: boolean;
  parentOptions?: { label: string; value: string }[];
}

export default function CategoryForm({ initialData = {}, isEdit = false, parentOptions = [] }: CategoryFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<CategoryFormData>({
    name: initialData.name || '',
    slug: initialData.slug || '',
    description: initialData.description || '',
    parentId: initialData.parentId || '',
    order: initialData.order || 0,
    status: initialData.status || 'active',
  });

  // تولید خودکار slug
  useEffect(() => {
    if (formData.name && !isEdit) {
      const slug = formData.name
        .trim()
        .toLowerCase()
        .replace(/[^\w\u0600-\u06FF\s]/g, '')
        .replace(/\s+/g, '-');
      setFormData(prev => ({ ...prev, slug }));
    }
  }, [formData.name, isEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // شبیه‌سازی ذخیره
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Category Data:', formData);
    
    setLoading(false);
    router.push('/admin/categories');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="lg:col-span-2">
          <Input
            label="نام دسته‌بندی"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="مثال: الکترونیک"
            required
          />
        </div>

        <div>
          <Input
            label="شناسه یکتا (Slug)"
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            placeholder="example-slug"
            required
          />
          <p className="text-xs text-gray-400 mt-1">آدرس یکتا برای دسته‌بندی در سایت</p>
        </div>

        <div>
          <Input
            label="ترتیب نمایش"
            type="number"
            value={formData.order}
            onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) })}
            placeholder="۰"
          />
        </div>

        <div>
          <CustomSelect
            label="دسته‌بندی والد"
            value={formData.parentId || ''}
            onChange={(value) => setFormData({ ...formData, parentId: value })}
            options={[{ label: 'بدون والد (دسته اصلی)', value: '' }, ...parentOptions]}
          />
        </div>

        <div>
          <CustomSelect
            label="وضعیت"
            value={formData.status}
            onChange={(value) => setFormData({ ...formData, status: value as 'active' | 'inactive' })}
            options={[
              { label: 'فعال', value: 'active' },
              { label: 'غیرفعال', value: 'inactive' },
            ]}
          />
        </div>

        <div className="lg:col-span-2">
          <Textarea
            label="توضیحات"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="توضیحات دسته‌بندی (اختیاری)"
            rows={4}
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t">
        <Button type="button" variant="ghost" onClick={() => router.back()}>
          انصراف
        </Button>
        <Button type="submit" variant="primary" loading={loading}>
          {isEdit ? 'ویرایش دسته‌بندی' : 'افزودن دسته‌بندی'}
        </Button>
      </div>
    </form>
  );
}