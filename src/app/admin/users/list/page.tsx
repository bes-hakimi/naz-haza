// src/app/admin/users/list/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { FiEye, FiUserX, FiTrash2, FiUsers } from 'react-icons/fi';
import DataTable from '@/src/components/ui/DataTable';
import type { Column } from '@/src/components/ui/DataTable/types';
import PageHeader from '@/src/components/admin/page-header/PageHeader';
import StatsCards from '@/src/components/admin/stats/StatsCards';
import UserFilters from './components/UserFilters';
import { usersData, countries } from '@/src/data/admin/users/user';
import type { User } from '@/src/types/admin/users/user';

const statusColors = {
  active: 'bg-success-50 text-success-600',
  inactive: 'bg-gray-100 text-gray-500',
};

const statusLabels = {
  active: 'فعال',
  inactive: 'غیرفعال',
};

const roleOptions = [
  { label: 'همه نقش‌ها', value: '' },
  { label: 'مدیر', value: 'admin' },
  { label: 'مدیر فروش', value: 'manager' },
  { label: 'کاربر', value: 'user' },
];

const statusFilterOptions = [
  { label: 'همه وضعیت‌ها', value: '' },
  { label: 'فعال', value: 'active' },
  { label: 'غیرفعال', value: 'inactive' },
];

export default function UsersListPage() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>(usersData);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const getCountryName = (code: string) => {
    if (!code) return '-';
    const country = countries.find(c => c.code === code);
    return country ? `${country.flag} ${country.name}` : code;
  };

  const handleDeactivate = (id: string) => {
    if (confirm('آیا از غیرفعال کردن این کاربر مطمئن هستید؟')) {
      setUsers(users.map(u =>
        u.id === id ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u
      ));
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('آیا از حذف این کاربر مطمئن هستید؟ این عملیات قابل بازگشت نیست.')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  const formatPrice = (price: number | undefined | null) => {
    if (!price && price !== 0) return '۰ $';
    return price.toLocaleString('fa-IR') + ' $';
  };

  // فیلتر کردن کاربران
  const filteredUsers = users.filter(user => {
    let matches = true;
    
    if (search) {
      matches = matches && (
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase()) ||
        user.phone.includes(search)
      );
    }
    
    if (roleFilter) {
      matches = matches && user.role === roleFilter;
    }
    
    if (statusFilter) {
      matches = matches && user.status === statusFilter;
    }
    
    return matches;
  });

  const columns: Column<User>[] = [
    {
      key: 'avatar',
      title: 'کاربر',
      width: '220px',
      render: (value: string, record: User) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100">
            <Image 
              src={value || '/images/avatar.png'} 
              alt={record.name} 
              width={40} 
              height={40} 
              className="object-cover" 
            />
          </div>
          <div>
            <p className="font-medium text-gray-800">{record.name || '-'}</p>
            <p className="text-xs text-gray-400">{record.email || '-'}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'phone',
      title: 'تماس',
      render: (value: string) => (
        <div className="text-sm">
          <p className="font-medium">{value || '-'}</p>
        </div>
      ),
    },
    {
      key: 'country',
      title: 'کشور',
      sortable: true,
      filterable: true,
      filterType: 'select',
      filterOptions: countries.map(c => ({ label: `${c.flag} ${c.name}`, value: c.code })),
      render: (value: string) => (
        <span className="text-sm">{getCountryName(value)}</span>
      ),
    },
    {
      key: 'role',
      title: 'نقش',
      sortable: true,
      filterable: true,
      filterType: 'select',
      filterOptions: roleOptions.filter(opt => opt.value !== ''),
      render: (value: string) => {
        const roleLabels: Record<string, string> = {
          admin: 'مدیر',
          manager: 'مدیر فروش',
          user: 'کاربر',
        };
        return (
          <span className="inline-flex px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-600">
            {roleLabels[value] || value}
          </span>
        );
      },
    },
    {
      key: 'ordersCount',
      title: 'سفارشات',
      sortable: true,
      align: 'center',
      render: (value: number) => (
        <span className="text-sm font-medium">{value || 0}</span>
      ),
    },
    {
      key: 'totalSpent',
      title: 'مجموع خرید',
      sortable: true,
      align: 'left',
      render: (value: number) => (
        <span className="text-sm font-bold text-gray-800">{formatPrice(value)}</span>
      ),
    },
    {
      key: 'lastLogin',
      title: 'آخرین ورود',
      sortable: true,
      width: '140px',
      render: (value: string) => (
        <span className="text-xs text-gray-500">{value || '-'}</span>
      ),
    },
    {
      key: 'status',
      title: 'وضعیت',
      sortable: true,
      filterable: true,
      filterType: 'select',
      filterOptions: [
        { label: 'فعال', value: 'active' },
        { label: 'غیرفعال', value: 'inactive' },
      ],
      render: (value: string) => {
        const status = (value || 'inactive') as keyof typeof statusColors;
        return (
          <span className={`inline-flex px-2 py-1 text-xs rounded-full ${statusColors[status]}`}>
            {statusLabels[status]}
          </span>
        );
      },
    },
  ];

  const actions = [
    {
      key: 'details',
      label: 'جزئیات',
      icon: <FiEye className="w-4 h-4" />,
      onClick: (record: User) => router.push(`/admin/users/${record.id}/details`),
    },
    {
      key: 'deactivate',
      label: 'غیرفعال',
      icon: <FiUserX className="w-4 h-4" />,
      onClick: (record: User) => handleDeactivate(record.id),
    },
    {
      key: 'delete',
      label: 'حذف',
      icon: <FiTrash2 className="w-4 h-4" />,
      onClick: (record: User) => handleDelete(record.id),
      danger: true,
    },
  ];

  // آمار
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === 'active').length;
  const inactiveUsers = users.filter(u => u.status === 'inactive').length;
  const totalOrders = users.reduce((sum, u) => sum + (u.ordersCount || 0), 0);

  const statsCards = [
    { label: 'کل کاربران', value: totalUsers },
    { label: 'کاربران فعال', value: activeUsers, color: 'success' as const },
    { label: 'کاربران غیرفعال', value: inactiveUsers, color: 'error' as const },
    { label: 'کل سفارشات', value: totalOrders, color: 'primary' as const },
  ];

  const clearFilters = () => {
    setSearch('');
    setRoleFilter('');
    setStatusFilter('');
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* PageHeader */}
      <PageHeader
        title="کاربران"
        description="مدیریت کاربران فروشگاه"
        icon={<FiUsers className="w-5 h-5" />}
        breadcrumbs={[
          { label: 'داشبورد', href: '/admin/dashboard' },
          { label: 'کاربران' }
        ]}
      />

      {/* Stats Cards */}
      <StatsCards cards={statsCards} />

      {/* Filters */}
      <UserFilters
        search={search}
        onSearchChange={setSearch}
        roleFilter={roleFilter}
        onRoleChange={setRoleFilter}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        roleOptions={roleOptions}
        statusOptions={statusFilterOptions}
        onClear={clearFilters}
      />

      {/* Data Table */}
      <DataTable
        data={filteredUsers}
        columns={columns}
        rowKey="id"
        searchable={false}
        filterable={false}
        sortable
        pagination
        pageSize={10}
        actions={actions}
        onRowClick={(record) => router.push(`/admin/users/${record.id}/details`)}
      />
    </div>
  );
}