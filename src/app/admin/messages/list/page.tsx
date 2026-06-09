// src/app/admin/messages/list/page.tsx
'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { FiMessageSquare } from 'react-icons/fi';
import MessagesTable from '../components/MessagesTable';
import PageHeader from '@/src/components/admin/page-header/PageHeader';
import StatsCards from '@/src/components/admin/stats/StatsCards';
import MessageFilters from './components/MessageFilters';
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

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('');
    setPriorityFilter('');
  };

  const statsCards = [
    { label: 'کل پیام‌ها', value: messageSummary.total },
    { label: 'خوانده نشده', value: messageSummary.unread, color: 'warning' as const },
    { label: 'پاسخ داده شده', value: messageSummary.replied, color: 'success' as const },
    { label: 'اسپم', value: messageSummary.spam, color: 'error' as const },
  ];

  return (
    <div className="space-y-6" dir="rtl">
      <PageHeader
        title="پیام‌ها"
        description="مدیریت پیام‌های مشتریان"
        icon={<FiMessageSquare className="w-5 h-5" />}
        breadcrumbs={[
          { label: 'داشبورد', href: '/admin/dashboard' },
          { label: 'پیام‌ها' }
        ]}
      />

      <StatsCards cards={statsCards} />

      <MessageFilters
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        priorityFilter={priorityFilter}
        onPriorityChange={setPriorityFilter}
        statusOptions={statusOptions}
        priorityOptions={priorityOptions}
        onClear={clearFilters}
      />

      <MessagesTable
        messages={filteredMessages}
        onRowClick={(message) => router.push(`/admin/messages/${message.id}/details`)}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
}