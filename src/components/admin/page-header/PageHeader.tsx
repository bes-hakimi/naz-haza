// src/components/admin/PageHeader.tsx (نسخه دوم - کارت سفید شیک)
'use client';

import Link from 'next/link';
import { FiChevronLeft } from 'react-icons/fi';

interface PageHeaderProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
  actions?: React.ReactNode;
}

export default function PageHeader({ title, description, icon, breadcrumbs, actions }: PageHeaderProps) {
  return (
    <div className="">
      {/* مسیر یاب */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <div className="flex items-center gap-1 text-sm mb-4">
          {breadcrumbs.map((item, index) => (
            <div key={index} className="flex items-center gap-1">
              {index > 0 && <FiChevronLeft className="w-4 h-4 text-gray-400" />}
              {item.href ? (
                <Link href={item.href} className="text-gray-500 hover:text-primary-600 transition">
                  {item.label}
                </Link>
              ) : (
                <span className="text-gray-800 font-medium">{item.label}</span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* کارت هدر */}
      <div className="group relative overflow-hidden rounded-lg bg-white p-3 md:p-6 border border-gray-200">
        {/* افکت هور (Glow effect) */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 bg-linear-to-r from-primary-500/5 to-secondary-500/5" />
        </div>

        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* آیکون */}
            {icon && (
              <div className="hidden md:flex w-14 h-14 bg-linear-to-br from-primary-500 to-secondary-500 rounded-2xl items-center justify-center text-white shadow-lg shadow-primary-200">
                {icon}
              </div>
            )}
            
            <div>
              <h1 className="text-lg md:text-xl font-bold bg-linear-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                {title}
              </h1>
              {description && (
                <p className="text-gray-500 mt-1 text-sm">{description}</p>
              )}
            </div>
          </div>
          
          {actions && (
            <div className="flex items-center gap-2 text-primary-500">
              {actions}
            </div>
          )}
        </div>

        {/* دکوراسیون پایین */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-primary-500 via-secondary-500 to-primary-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
      </div>
    </div>
  );
}