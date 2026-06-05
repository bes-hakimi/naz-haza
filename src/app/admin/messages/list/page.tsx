// src/app/admin/messages/list/page.tsx
'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { FiSearch } from 'react-icons/fi';
import MessagesTable from '../components/MessagesTable';
import Button from '@/src/components/ui/Button';
import Input from '@/src/components/ui/Input';
import CustomSelect from '@/src/components/ui/CustomSelect';
import { messagesData, messageSummary, statusOptions, priorityOptions } from '@/src/data/admin/messages/message';
import type { Message } from '@/src/types/admin/messages/message';

export default function MessagesListPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>(messagesData);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');

  const filteredMessages = useMemo(() => {
    let filtered = [...messages];
    
    if (search) {
      filtered = filtered.filter(m => 
        m.name.includes(search) ||
        m.email.includes(search) ||
        m.subject.includes(search) ||
        m.message.includes(search)
      );
    }
    
    if (statusFilter) {
      filtered = filtered.filter(m => m.status === statusFilter);
    }
    
    if (priorityFilter) {
      filtered = filtered.filter(m => m.priority === priorityFilter);
    }
    
    return filtered;
  }, [messages, search, statusFilter, priorityFilter]);

  const handleStatusChange = (id: string, newStatus: Message['status']) => {
    setMessages(messages.map(m => m.id === id ? { ...m, status: newStatus } : m));
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">پیام‌ها</h1>
        <p className="text-gray-500 mt-1">مدیریت پیام‌های کاربران</p>
      </div>

      {/* کارت‌های آمار */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500">کل پیام‌ها</p>
          <p className="text-2xl font-bold text-gray-800">{messageSummary.total}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500">خوانده نشده</p>
          <p className="text-2xl font-bold text-blue-600">{messageSummary.unread}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500">پاسخ داده شده</p>
          <p className="text-2xl font-bold text-green-600">{messageSummary.replied}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500">اسپم</p>
          <p className="text-2xl font-bold text-red-600">{messageSummary.spam}</p>
        </div>
      </div>

      {/* فیلترها */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="جستجوی پیام‌ها..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pr-10"
            />
          </div>
          <CustomSelect
            value={statusFilter}
            onChange={setStatusFilter}
            options={statusOptions}
            placeholder="همه وضعیت‌ها"
          />
          <CustomSelect
            value={priorityFilter}
            onChange={setPriorityFilter}
            options={priorityOptions}
            placeholder="همه اولویت‌ها"
          />
          <Button variant="ghost" onClick={() => { setSearch(''); setStatusFilter(''); setPriorityFilter(''); }}>
            پاک کردن فیلترها
          </Button>
        </div>
      </div>

      {/* جدول پیام‌ها */}
      <MessagesTable
        messages={filteredMessages}
        onRowClick={(message) => router.push(`/admin/messages/${message.id}/details`)}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
}