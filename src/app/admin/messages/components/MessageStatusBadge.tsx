// src/app/admin/messages/components/MessageStatusBadge.tsx
'use client';

import { MessageStatus, messageStatusConfig } from '@/src/types/admin/messages/message';

interface MessageStatusBadgeProps {
  status: MessageStatus;
}

export default function MessageStatusBadge({ status }: MessageStatusBadgeProps) {
  const config = messageStatusConfig[status];
  
  return (
    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-lg ${config.bgColor} ${config.color}`}>
      {config.label}
    </span>
  );
}