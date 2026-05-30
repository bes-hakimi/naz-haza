// src/app/admin/layout.tsx
'use client';

import { useState } from 'react';
import TopBar from '@/src/components/admin/topbar/TopBar';
import Sidebar from '@/src/components/admin/sidebar/Sidebar';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gray-100" dir="rtl">
      {/* TopBar */}
      <TopBar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      {/* Sidebar + Main Content */}
      <div className="flex pt-16">
        <Sidebar isOpen={sidebarOpen} />
        
        {/* Main Content */}
        <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'mr-64' : 'mr-0'} p-6`}>
          {children}
        </main>
      </div>
    </div>
  );
}