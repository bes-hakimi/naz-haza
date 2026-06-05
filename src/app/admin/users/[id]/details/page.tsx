// src/app/admin/users/[id]/details/page.tsx
'use client';

import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiMail, FiPhone, FiMapPin, FiCalendar, FiShoppingBag, FiDollarSign, FiGlobe, FiClock, FiCpu, FiServer } from 'react-icons/fi';
import Button from '@/src/components/ui/Button';
import { usersData, countries } from '@/src/data/admin/users/user';

const statusLabels = { active: 'فعال', inactive: 'غیرفعال' };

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

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm">
        <Link href="/admin/users/list" className="text-gray-500 hover:text-primary-600">کاربران</Link>
        <FiArrowRight className="w-4 h-4 text-gray-400" />
        <span className="text-gray-800">{user.name}</span>
      </div>

      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">جزئیات کاربر</h1>
        <Button variant="ghost" onClick={() => router.back()}>بازگشت</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* پروفایل */}
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-primary-100">
            <Image src={user.avatar || '/images/avatar.png'} alt={user.name} width={128} height={128} className="object-cover" />
          </div>
          <h2 className="text-xl font-bold mt-4">{user.name}</h2>
          <p className="text-gray-500">{user.email}</p>
          <div className="mt-3 flex justify-center gap-2">
            <span className={`inline-flex px-3 py-1 text-sm rounded-full ${user.status === 'active' ? 'bg-success-50 text-success-600' : 'bg-gray-100 text-gray-500'}`}>
              {statusLabels[user.status]}
            </span>
          </div>
        </div>

        {/* اطلاعات تماس و آدرس */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">اطلاعات تماس</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <FiMail className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">ایمیل</p>
                  <p className="text-sm">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FiPhone className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">شماره موبایل</p>
                  <p className="text-sm">{user.phone}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">آدرس</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <FiGlobe className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">کشور</p>
                  <p className="text-sm">{country ? `${country.flag} ${country.name}` : user.country}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FiMapPin className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">شهر</p>
                  <p className="text-sm">{user.city}</p>
                </div>
              </div>
              <div className="md:col-span-2">
                <p className="text-xs text-gray-400 mb-1">آدرس کامل</p>
                <p className="text-sm">{user.address}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">کد پستی</p>
                <p className="text-sm">{user.postalCode}</p>
              </div>
            </div>
          </div>

          {/* اطلاعات حساب */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">اطلاعات حساب</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <FiCalendar className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">تاریخ عضویت</p>
                  <p className="text-sm">{user.registeredAt}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FiClock className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">آخرین ورود</p>
                  <p className="text-sm">{user.lastLogin}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FiServer className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">IP آدرس</p>
                  <p className="text-sm">{user.ipAddress || '-'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FiCpu className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">دستگاه / مرورگر</p>
                  <p className="text-sm">{user.device || '-'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* آمار خرید */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">آمار خرید</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <FiShoppingBag className="w-6 h-6 mx-auto text-primary-500 mb-2" />
                <p className="text-2xl font-bold">{user.ordersCount}</p>
                <p className="text-sm text-gray-500">تعداد سفارشات</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <FiDollarSign className="w-6 h-6 mx-auto text-primary-500 mb-2" />
                <p className="text-2xl font-bold">{user.totalSpent.toLocaleString('fa-IR')}</p>
                <p className="text-sm text-gray-500">مجموع خرید ($)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}