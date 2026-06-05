// src/app/admin/messages/[id]/details/page.tsx
'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import Button from '@/src/components/ui/Button';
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
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/messages/list">
            <Button variant="ghost" size="sm">
              <FiArrowRight className="ml-2 w-4 h-4" />
              بازگشت به پیام‌ها
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">جزئیات پیام</h1>
            <p className="text-gray-500 mt-1">از: {message.name}</p>
          </div>
        </div>
      </div>

      <MessageDetails message={message} onReply={handleReply} />
    </div>
  );
}