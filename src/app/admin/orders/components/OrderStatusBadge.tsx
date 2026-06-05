
'use client';

import { OrderStatus, orderStatusConfig } from '@/src/types/admin/orders/order';

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

export default function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const config = orderStatusConfig[status];
  
  return (
    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-lg ${config.bgColor} ${config.color}`}>
      {config.label}
    </span>
  );
}