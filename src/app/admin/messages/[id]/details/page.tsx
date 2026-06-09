// src/app/admin/messages/[id]/details/page.tsx
'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { FiMessageSquare } from 'react-icons/fi';
import Button from '@/src/components/ui/Button';
import PageHeader from '@/src/components/admin/page-header/PageHeader';
import MessageDetails from '../../components/MessageDetails';
import { messagesData } from '@/src/data/admin/messages/message';
import type { Message } from '@/src/types/admin/messages/message';

export default function MessageDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>(messagesData);
  const message = messages.find(m => m.id === id);

  const handleReply = (replyMessage: string) => {
    // در اینجا می‌توانید API ارسال ایمیل را فراخوانی کنید
    console.log('Reply to:', message?.email);
    console.log('Reply message:', replyMessage);
    
    // به‌روزرسانی وضعیت پیام به پاسخ داده شده
    setMessages(prev => prev.map(m => 
      m.id === id ? { ...m, status: 'replied' as const, repliedAt: new Date().toLocaleString('fa-IR') } : m
    ));
    
    alert('پاسخ شما با موفقیت ارسال شد');
    router.push('/admin/messages/list');
  };

  if (!message) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">پیام مورد نظر یافت نشد</p>
        <Button className="mt-4" onClick={() => router.back()}>بازگشت</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6" dir="rtl">
      {/* PageHeader */}
      <PageHeader
        title="جزئیات پیام"
        description={`از: ${message.name}`}
        icon={<FiMessageSquare className="w-5 h-5" />}
        breadcrumbs={[
          { label: 'داشبورد', href: '/admin/dashboard' },
          { label: 'پیام‌ها', href: '/admin/messages/list' },
          { label: 'جزئیات پیام' }
        ]}
        actions={
          <Button variant="outline" size="sm" onClick={() => router.back()}>
            بازگشت به پیام‌ها
          </Button>
        }
      />

      {/* Message Details */}
      <MessageDetails message={message} onReply={handleReply} />
    </div>
  );
}