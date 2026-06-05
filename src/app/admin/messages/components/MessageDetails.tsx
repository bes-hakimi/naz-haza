// src/app/admin/messages/components/MessageDetails.tsx
'use client';

import { useState } from 'react';
import { Message, messagePriorityConfig } from '@/src/types/admin/messages/message';
import MessageStatusBadge from './MessageStatusBadge';
import Button from '@/src/components/ui/Button';
import Textarea from '@/src/components/ui/Textarea';

interface MessageDetailsProps {
  message: Message;
  onReply?: (replyMessage: string) => void;
}

export default function MessageDetails({ message, onReply }: MessageDetailsProps) {
  const [replyText, setReplyText] = useState('');
  const [showReply, setShowReply] = useState(false);

  const getPriority = (priority: string) => {
    const config = messagePriorityConfig[priority as keyof typeof messagePriorityConfig];
    return config ? `${config.icon} ${config.label}` : '-';
  };

  const handleReply = () => {
    if (replyText.trim() && onReply) {
      onReply(replyText);
      setShowReply(false);
      setReplyText('');
    }
  };

  return (
    <div className="space-y-6">
      {/* اطلاعات پیام */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold text-gray-800">{message.subject}</h3>
            <p className="text-sm text-gray-500">ارسال شده در {message.createdAt}</p>
          </div>
          <MessageStatusBadge status={message.status} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">اطلاعات فرستنده</h4>
            <div className="space-y-2 text-sm">
              <p><span className="text-gray-500">نام:</span> {message.name}</p>
              <p><span className="text-gray-500">ایمیل:</span> {message.email}</p>
              <p><span className="text-gray-500">تلفن:</span> {message.phone}</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">اطلاعات فنی</h4>
            <div className="space-y-2 text-sm">
              <p><span className="text-gray-500">اولویت:</span> {getPriority(message.priority)}</p>
              <p><span className="text-gray-500">IP آدرس:</span> {message.ipAddress || '-'}</p>
              <p><span className="text-gray-500">مرورگر:</span> {message.userAgent || '-'}</p>
            </div>
          </div>
        </div>

        {message.repliedAt && (
          <div className="mt-4 p-3 bg-green-50 rounded-lg">
            <p className="text-sm text-green-600">پاسخ داده شده در: {message.repliedAt}</p>
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-gray-200">
          <h4 className="font-semibold text-gray-800 mb-2">متن پیام</h4>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-gray-700 whitespace-pre-wrap">{message.message}</p>
          </div>
        </div>
      </div>

      {/* بخش پاسخ */}
      {onReply && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          {!showReply ? (
            <Button variant="primary" onClick={() => setShowReply(true)}>
              پاسخ به پیام
            </Button>
          ) : (
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-800">پاسخ به پیام</h4>
              <Textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="متن پاسخ خود را وارد کنید..."
                rows={5}
              />
              <div className="flex justify-end gap-3">
                <Button variant="ghost" onClick={() => setShowReply(false)}>
                  انصراف
                </Button>
                <Button variant="primary" onClick={handleReply}>
                  ارسال پاسخ
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}