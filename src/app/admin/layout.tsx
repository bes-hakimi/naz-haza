'use client';

import { useState } from 'react';
import TopBar from '@/src/components/admin/topbar/TopBar';
import Sidebar from '@/src/components/admin/sidebar/Sidebar';
import MobileBottomNav from '@/src/components/admin/mobile-nav/MobileBottomNav';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gray-100" dir="rtl">
      <TopBar
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar isOpen={sidebarOpen} />
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav />

      {/* Main Content */}
      <main
        className={`
          pt-20
          p-4 md:p-6
          pb-24
          transition-all duration-300
          md:pb-6 md:pt-20
          ${sidebarOpen ? 'md:mr-64' : 'md:mr-0'}
        `}
      >
        {children}
      </main>
    </div>
  );
}