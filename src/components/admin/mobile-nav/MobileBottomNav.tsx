'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { FiGrid } from 'react-icons/fi';

import MobileNavItem from './MobileNavItem';
import MobileMoreSheet from './MobileMoreSheet';
import { mainItems } from './constants';

export default function MobileBottomNav() {
  const pathname = usePathname();
  const [showMore, setShowMore] = useState(false);

  const isActive = (path: string) => {
    if (path === '/admin') {
      return pathname === path;
    }

    return pathname.startsWith(path);
  };

  return (
    <>
      <MobileMoreSheet
        open={showMore}
        onClose={() => setShowMore(false)}
      />

      <nav className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-gray-300 shadow-lg md:hidden">
        <div className="grid grid-cols-5 h-16">
          {mainItems.map((item) => (
            <MobileNavItem
              key={item.path}
              item={item}
              active={isActive(item.path)}
            />
          ))}

          <button
            onClick={() => setShowMore(true)}
            className="flex flex-col items-center justify-center gap-1 text-gray-500"
          >
            <FiGrid className="w-5 h-5" />

            <span className="text-[10px] font-medium">
              بیشتر
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}