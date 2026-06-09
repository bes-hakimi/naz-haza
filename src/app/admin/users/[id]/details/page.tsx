// src/app/admin/users/[id]/details/page.tsx
'use client';

import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { FiUsers, FiMail, FiPhone, FiMapPin, FiCalendar, FiShoppingBag, FiDollarSign, FiGlobe, FiClock, FiCpu, FiServer } from 'react-icons/fi';
import Button from '@/src/components/ui/Button';
import PageHeader from '@/src/components/admin/page-header/PageHeader';
import { usersData, countries } from '@/src/data/admin/users/user';

const statusLabels = { active: 'فعال', inactive: 'غیرفعال' };
const statusColors = { active: 'bg-success-50 text-success-600', inactive: 'bg-gray-100 text-gray-500' };

export default function UserDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const user = usersData.find(u => u.id === id);

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">کاربر یافت نشد</p>
        <Button className="mt-4" onClick={() => router.back()}>بازگشت</Button>
      </div>
    );
  }

  const country = countries.find(c => c.code === user.country);
  const formatCurrency = (price: number) => {
    return price.toLocaleString('fa-IR') + ' $';
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* PageHeader */}
      <PageHeader
        title="جزئیات کاربر"
        description={`مشاهده اطلاعات کامل ${user.name}`}
        icon={<FiUsers className="w-5 h-5" />}
        breadcrumbs={[
          { label: 'داشبورد', href: '/admin/dashboard' },
          { label: 'کاربران', href: '/admin/users/list' },
          { label: 'جزئیات کاربر' }
        ]}
        actions={
          <Button variant="outline" size="sm" onClick={() => router.back()}>
            بازگشت
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* پروفایل */}
        <div className="bg-white rounded-lg shadow-sm p-6 text-center">
          <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-primary-100">
            <Image 
              src={user.avatar || '/images/avatar.png'} 
              alt={user.name} 
              width={128} 
              height={128} 
              className="object-cover" 
            />
          </div>
          <h2 className="text-xl font-bold mt-4">{user.name}</h2>
          <p className="text-gray-500 text-sm mt-1">{user.email}</p>
          
          {/* نقش کاربر */}
          <div className="mt-3">
            <span className="inline-flex px-3 py-1 text-xs rounded-full bg-primary-100 text-primary-600">
              {user.role === 'admin' ? 'مدیر' : user.role === 'manager' ? 'مدیر فروش' : 'کاربر'}
            </span>
          </div>
          
          {/* وضعیت */}
          <div className="mt-2">
            <span className={`inline-flex px-3 py-1 text-sm rounded-full ${statusColors[user.status]}`}>
              {statusLabels[user.status]}
            </span>
          </div>
        </div>

        {/* اطلاعات تماس و آدرس */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-4 border-b border-gray-300 pb-2">اطلاعات تماس</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                  <FiMail className="text-blue-500 w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">ایمیل</p>
                  <p className="text-sm font-medium">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                  <FiPhone className="text-green-500 w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">شماره موبایل</p>
                  <p className="text-sm font-medium">{user.phone}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-4 border-b border-gray-300 pb-2">آدرس</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center">
                  <FiGlobe className="text-purple-500 w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">کشور</p>
                  <p className="text-sm font-medium">{country ? `${country.flag} ${country.name}` : user.country}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center">
                  <FiMapPin className="text-orange-500 w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">شهر</p>
                  <p className="text-sm font-medium">{user.city}</p>
                </div>
              </div>
              <div className="md:col-span-2">
                <p className="text-xs text-gray-400 mb-1">آدرس کامل</p>
                <p className="text-sm bg-gray-50 p-2 rounded-lg">{user.address}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">کد پستی</p>
                <p className="text-sm font-medium">{user.postalCode}</p>
              </div>
            </div>
          </div>

          {/* اطلاعات حساب */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-4 border-b border-gray-300 pb-2">اطلاعات حساب</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center">
                  <FiCalendar className="text-indigo-500 w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">تاریخ عضویت</p>
                  <p className="text-sm font-medium">{user.registeredAt}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-yellow-50 rounded-lg flex items-center justify-center">
                  <FiClock className="text-yellow-500 w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">آخرین ورود</p>
                  <p className="text-sm font-medium">{user.lastLogin}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                  <FiServer className="text-gray-500 w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">IP آدرس</p>
                  <p className="text-sm font-medium">{user.ipAddress || '-'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                  <FiCpu className="text-gray-500 w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">دستگاه / مرورگر</p>
                  <p className="text-sm font-medium">{user.device || '-'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* آمار خرید */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-4 border-b border-gray-300 pb-2">آمار خرید</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-linear-to-br from-blue-50 to-blue-100 rounded-lg">
                <FiShoppingBag className="w-8 h-8 mx-auto text-primary-500 mb-2" />
                <p className="text-2xl font-bold text-gray-800">{user.ordersCount}</p>
                <p className="text-sm text-gray-500">تعداد سفارشات</p>
              </div>
              <div className="text-center p-4 bg-linear-to-br from-green-50 to-green-100 rounded-lg">
                <FiDollarSign className="w-8 h-8 mx-auto text-primary-500 mb-2" />
                <p className="text-2xl font-bold text-gray-800">{formatCurrency(user.totalSpent)}</p>
                <p className="text-sm text-gray-500">مجموع خرید</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}