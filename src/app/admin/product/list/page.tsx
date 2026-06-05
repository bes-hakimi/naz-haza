// src/app/admin/product/list/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { FiPlus, FiEdit2, FiTrash2, FiEye, FiCopy, FiPackage } from 'react-icons/fi';
import DataTable from '@/src/components/ui/DataTable';
import type { Column } from '@/src/components/ui/DataTable/types';
import Button from '@/src/components/ui/Button';
import { productsData, categoriesForFilter } from '@/src/data/admin/product/list';
import type { Product } from '@/src/types/admin/product/list';

const statusOptions = [
  { label: 'منتشر شده', value: 'published' },
  { label: 'پیش‌نویس', value: 'draft' },
  { label: 'بایگانی شده', value: 'archived' },
];

const statusColors: Record<string, string> = {
  published: 'bg-success-50 text-success-600',
  draft: 'bg-gray-100 text-gray-600',
  archived: 'bg-error-50 text-error-600',
};

const statusLabels: Record<string, string> = {
  published: 'منتشر شده',
  draft: 'پیش‌نویس',
  archived: 'بایگانی شده',
};

export default function ProductsListPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>(productsData);
  const [loading, setLoading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);

  // تابع فرمت قیمت با بررسی کامل
  const formatPrice = (price: number | undefined | null) => {
    if (price === undefined || price === null) return '۰ $';
    return price.toLocaleString('fa-IR') + ' $';
  };

  const handleDelete = (id: string) => {
    if (confirm('آیا از حذف این محصول مطمئن هستید؟')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const handleDeleteMultiple = () => {
    if (selectedRowKeys.length === 0) {
      alert('لطفاً حداقل یک محصول را انتخاب کنید');
      return;
    }
    if (confirm(`آیا از حذف ${selectedRowKeys.length} محصول انتخاب شده مطمئن هستید؟`)) {
      setProducts(products.filter(p => !selectedRowKeys.includes(p.id)));
      setSelectedRowKeys([]);
    }
  };

  const handleDuplicate = (product: Product) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      name: `${product.name} (کپی)`,
      sku: `${product.sku}-copy`,
      status: 'draft',
      createdAt: new Date().toLocaleDateString('fa-IR'),
      salesCount: 0,
    };
    setProducts([newProduct, ...products]);
    alert('محصول با موفقیت تکثیر شد');
  };

  const handleStatusChange = (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'published' ? 'draft' : 
                      currentStatus === 'draft' ? 'archived' : 'published';
    setProducts(products.map(p =>
      p.id === id ? { ...p, status: newStatus as Product['status'] } : p
    ));
  };

  // تعریف ستون‌های جدول
  const columns: Column<Product>[] = [
    {
      key: 'image',
      title: 'عکس',
      width: '70px',
      render: (value: string) => (
        <div className="w-10 h-10 relative rounded-lg overflow-hidden border border-gray-200">
          <Image
            src={value || '/images/placeholder.jpg'}
            alt="product"
            width={40}
            height={40}
            className="object-cover"
          />
        </div>
      ),
    },
    {
      key: 'name',
      title: 'نام محصول',
      sortable: true,
      filterable: true,
      render: (value: string, record: Product) => (
        <div>
          <p className="font-medium text-gray-800">{value || '-'}</p>
          <p className="text-xs text-gray-400">SKU: {record.sku || '-'}</p>
        </div>
      ),
    },
    {
      key: 'categoryName',
      title: 'دسته‌بندی',
      sortable: true,
      filterable: true,
      filterType: 'select',
      filterOptions: categoriesForFilter,
      render: (value: string) => (
        <span className="inline-flex px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-600">
          {value || '-'}
        </span>
      ),
    },
    {
      key: 'price',
      title: 'قیمت',
      sortable: true,
      align: 'left',
      render: (value: number, record: Product) => (
        <div>
          <p className="font-bold text-gray-800">{formatPrice(value)}</p>
          {record.comparePrice && record.comparePrice > (value || 0) && (
            <p className="text-xs text-gray-400 line-through">
              {formatPrice(record.comparePrice)}
            </p>
          )}
        </div>
      ),
    },
    {
      key: 'stock',
      title: 'موجودی',
      sortable: true,
      align: 'center',
      render: (value: number) => (
        <span className={`text-sm font-medium ${(value || 0) > 0 ? 'text-success-600' : 'text-error-600'}`}>
          {(value || 0) > 0 ? `${value} عدد` : 'ناموجود'}
        </span>
      ),
    },
    {
      key: 'salesCount',
      title: 'فروش',
      sortable: true,
      align: 'center',
      render: (value: number) => (
        <span className="text-sm text-gray-600">{(value || 0)} عدد</span>
      ),
    },
    {
      key: 'status',
      title: 'وضعیت',
      sortable: true,
      filterable: true,
      filterType: 'select',
      filterOptions: statusOptions,
      render: (value: string, record: Product) => {
        const status = (value || 'draft') as keyof typeof statusColors;
        return (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleStatusChange(record.id, status);
            }}
            className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-lg ${statusColors[status]}`}
          >
            {status === 'published' && <FiEye className="w-3 h-3" />}
            {status === 'draft' && <FiPackage className="w-3 h-3" />}
            {status === 'archived' && <FiTrash2 className="w-3 h-3" />}
            {statusLabels[status]}
          </button>
        );
      },
    },
    {
      key: 'createdAt',
      title: 'تاریخ ایجاد',
      sortable: true,
      width: '110px',
      align: 'center',
      render: (value: string) => <span>{value || '-'}</span>,
    },
  ];

  // اکشن‌های جدول
  const actions = [
    {
      key: 'details',
      label: 'جزئیات',
      icon: <FiEye className="w-4 h-4" />,
      onClick: (record: Product) => router.push(`/admin/products/${record.id}/details`),
    },
    {
      key: 'edit',
      label: 'ویرایش',
      icon: <FiEdit2 className="w-4 h-4" />,
      onClick: (record: Product) => router.push(`/admin/products/${record.id}/edit`),
    },
    {
      key: 'duplicate',
      label: 'تکثیر',
      icon: <FiCopy className="w-4 h-4" />,
      onClick: (record: Product) => handleDuplicate(record),
    },
    {
      key: 'delete',
      label: 'حذف',
      icon: <FiTrash2 className="w-4 h-4" />,
      onClick: (record: Product) => handleDelete(record.id),
      danger: true,
    },
  ];

  return (
    <div className="space-y-6">
      {/* هدر */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">محصولات</h1>
          <p className="text-gray-500 mt-1">مدیریت محصولات فروشگاه</p>
        </div>
        <div className="flex items-center gap-3">
          {selectedRowKeys.length > 0 && (
            <Button
              variant="error"
              onClick={handleDeleteMultiple}
            >
              حذف انتخابی ({selectedRowKeys.length})
            </Button>
          )}
          <Link href="/admin/product/add">
            <Button variant="primary">
              <FiPlus className="ml-2 w-4 h-4" />
              محصول جدید
            </Button>
          </Link>
        </div>
      </div>

      {/* آمار سریع */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500">کل محصولات</p>
          <p className="text-2xl font-bold text-gray-800">{products.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500">منتشر شده</p>
          <p className="text-2xl font-bold text-success-600">
            {products.filter(p => p.status === 'published').length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500">پیش‌نویس</p>
          <p className="text-2xl font-bold text-gray-600">
            {products.filter(p => p.status === 'draft').length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500">ناموجود</p>
          <p className="text-2xl font-bold text-error-600">
            {products.filter(p => (p.stock || 0) === 0).length}
          </p>
        </div>
      </div>

      {/* جدول داده‌ها */}
      <DataTable
        data={products}
        columns={columns}
        rowKey="id"
        loading={loading}
        searchable
        searchPlaceholder="جستجوی محصولات..."
        searchFields={['name', 'sku']}
        filterable
        sortable
        pagination
        pageSize={10}
        pageSizeOptions={[10, 20, 50, 100]}
        selectable
        selectedRowKeys={selectedRowKeys}
        onSelectRow={setSelectedRowKeys}
        actions={actions}
        striped
        hoverable
        bordered={false}
        emptyText="هیچ محصولی یافت نشد"
        onRowClick={(record) => router.push(`/admin/products/${record.id}/details`)}
        onExport={() => {
          console.log('Export products:', products);
          alert('خروجی گرفته شد');
        }}
      />
    </div>
  );
}