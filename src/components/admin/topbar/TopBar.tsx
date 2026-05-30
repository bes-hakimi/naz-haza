// src/components/admin/topbar/TopBar.tsx
'use client';

import { useState } from 'react';
import { FiMenu, FiBell, FiUser, FiLogOut, FiChevronDown } from 'react-icons/fi';

interface TopBarProps {
  onMenuClick: () => void;
}

export default function TopBar({ onMenuClick }: TopBarProps) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const adminName = "مدیر سیستم"; 

  return (
    <header className="fixed top-0 right-0 left-0 bg-white shadow-md z-50">
      <div className="flex items-center justify-between px-6 py-3">
        {/* سمت راست - منو و لوگو */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <FiMenu className="w-5 h-5 text-gray-600" />
          </button>
          
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-primary-500">پنل مدیریت</h1>
            <span className="mr-2 text-xs text-gray-400">نسخه 1.0</span>
          </div>
        </div>

        {/* سمت چپ - نوتیفیکیشن و پروفایل */}
        <div className="flex items-center gap-4">
          {/* دکمه نوتیفیکیشن */}
          <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <FiBell className="w-5 h-5 text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-error-500 rounded-full"></span>
          </button>

          {/* منوی کاربر */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                <FiUser className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700">{adminName}</span>
              <FiChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {showUserMenu && (
              <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10">
                <button className="w-full px-4 py-2 text-right text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                  <FiUser className="w-4 h-4" />
                  <span>پروفایل</span>
                </button>
                <button className="w-full px-4 py-2 text-right text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                  <FiLogOut className="w-4 h-4 text-error-500" />
                  <span className="text-error-500">خروج</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}