// src/app/admin/messages/components/MessagesTable.tsx
'use client';

import { Message, messagePriorityConfig } from '@/src/types/admin/messages/message';
import MessageStatusBadge from './MessageStatusBadge';

interface MessagesTableProps {
  messages: Message[];
  onRowClick: (message: Message) => void;
  onStatusChange: (id: string, status: Message['status']) => void;
}

export default function MessagesTable({ messages, onRowClick, onStatusChange }: MessagesTableProps) {
  const getPriority = (priority: string) => {
    const config = messagePriorityConfig[priority as keyof typeof messagePriorityConfig];
    return config ? `${config.icon} ${config.label}` : '-';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr className="text-right">
              <th className="px-6 py-3 text-xs font-medium text-gray-500">فرستنده</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">موضوع</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">اولویت</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">تاریخ</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">وضعیت</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500">عملیات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {messages.map((message) => (
              <tr
                key={message.id}
                className={`hover:bg-gray-50 transition-colors cursor-pointer ${message.status === 'unread' ? 'bg-blue-50/30' : ''}`}
              >
                <td className="px-6 py-4" onClick={() => onRowClick(message)}>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{message.name}</p>
                    <p className="text-xs text-gray-400">{message.email}</p>
                  </div>
                </td>
                <td className="px-6 py-4" onClick={() => onRowClick(message)}>
                  <div>
                    <p className={`text-sm ${message.status === 'unread' ? 'font-bold text-gray-900' : 'text-gray-600'}`}>
                      {message.subject}
                    </p>
                    <p className="text-xs text-gray-400 line-clamp-1">{message.message.substring(0, 50)}...</p>
                  </div>
                </td>
                <td className="px-6 py-4" onClick={() => onRowClick(message)}>
                  <span className="text-sm">{getPriority(message.priority)}</span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500" onClick={() => onRowClick(message)}>
                  {message.createdAt}
                </td>
                <td className="px-6 py-4" onClick={() => onRowClick(message)}>
                  <MessageStatusBadge status={message.status} />
                </td>
                <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                  <select
                    value={message.status}
                    onChange={(e) => onStatusChange(message.id, e.target.value as Message['status'])}
                    className="text-sm border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:border-primary-500"
                  >
                    <option value="unread">نخوانده</option>
                    <option value="read">خوانده شده</option>
                    <option value="replied">پاسخ داده شده</option>
                    <option value="spam">اسپم</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}