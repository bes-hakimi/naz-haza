'use client';

import Link from 'next/link';
import { FiX } from 'react-icons/fi';
import { moreItems } from './constants';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function MobileMoreSheet({
  open,
  onClose,
}: Props) {
  return (
    <>
      <div
        onClick={onClose}
        className={`
          fixed inset-0 z-40 bg-black/40
          transition-opacity duration-300
          ${
            open
              ? 'opacity-100 visible'
              : 'opacity-0 invisible'
          }
        `}
      />

      <div
        className={`
          fixed bottom-0 left-0 right-0
          z-50 bg-white rounded-t-lg
          shadow-2xl
          transition-transform duration-300
          ${
            open
              ? 'translate-y-0'
              : 'translate-y-full'
          }
        `}
      >
        <div className="flex items-center justify-between p-5 border-b border-gray-300">
          <h3 className="font-semibold">
            منوهای بیشتر
          </h3>

          <button onClick={onClose}>
            <FiX size={22} />
          </button>
        </div>

        <div className="p-4 space-y-2">
          {moreItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={onClose}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100"
              >
                <Icon className="w-5 h-5" />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}