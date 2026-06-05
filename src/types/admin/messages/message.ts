// src/app/admin/messages/types/message.types.ts

export interface Message {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'read' | 'unread' | 'replied' | 'spam';
  priority: 'high' | 'medium' | 'low';
  createdAt: string;
  repliedAt?: string;
  ipAddress?: string;
  userAgent?: string;
}

export interface MessageSummary {
  total: number;
  unread: number;
  replied: number;
  spam: number;
}

export type MessageStatus = 'read' | 'unread' | 'replied' | 'spam';
export type MessagePriority = 'high' | 'medium' | 'low';

export const messageStatusConfig: Record<MessageStatus, { label: string; color: string; bgColor: string }> = {
  unread: { label: 'نخوانده', color: 'text-blue-600', bgColor: 'bg-blue-50' },
  read: { label: 'خوانده شده', color: 'text-gray-600', bgColor: 'bg-gray-100' },
  replied: { label: 'پاسخ داده شده', color: 'text-green-600', bgColor: 'bg-green-50' },
  spam: { label: 'اسپم', color: 'text-red-600', bgColor: 'bg-red-50' },
};

export const messagePriorityConfig: Record<MessagePriority, { label: string; color: string; icon: string }> = {
  high: { label: 'بالا', color: 'text-red-600', icon: '🔴' },
  medium: { label: 'متوسط', color: 'text-yellow-600', icon: '🟡' },
  low: { label: 'پایین', color: 'text-green-600', icon: '🟢' },
};