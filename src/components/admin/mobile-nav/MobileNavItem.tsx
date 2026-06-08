'use client';

import Link from 'next/link';
import { MobileNavItemType } from './types';

interface Props {
  item: MobileNavItemType;
  active: boolean;
}

export default function MobileNavItem({
  item,
  active,
}: Props) {
  const Icon = item.icon;

  return (
    <Link
      href={item.path}
      className={`
        flex flex-col items-center justify-center gap-1
        transition-colors
        ${
          active
            ? 'text-primary-600'
            : 'text-gray-500'
        }
      `}
    >
      <Icon className="w-5 h-5" />

      <span className="text-[10px] font-medium">
        {item.title}
      </span>
    </Link>
  );
}