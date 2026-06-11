// src/components/ui/PageHero.tsx

import { ReactNode } from "react";

interface PageHeroProps {
  badge?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

const PageHero = ({ 
  badge, 
  title, 
  description, 
  children, 
  className = "" 
}: PageHeroProps) => {
  return (
    <div className={`mt-20 overflow-hidden rounded-xl bg-linear-to-br from-primary-200 to-primary-500 p-4 xl:px-6 xl:py-12 text-white sm:px-10 lg:px-14 lg:py-16 ${className}`}>
      
      {/* الگوی تزئینی */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hazara-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M20 5 L25 15 L35 15 L28 23 L31 35 L20 28 L9 35 L12 23 L5 15 L15 15 Z" fill="none" stroke="white" strokeWidth="0.9" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hazara-pattern)" />
        </svg>
      </div>

      <div className="relative z-10">
        {badge && (
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-2 md:px-4 py-1 text-xs md:text-sm font-medium backdrop-blur">
            {badge}
          </span>
        )}

        <h1 className="mt-2 md:mt-4 text-lg sm:text-xl md:text-4xl font-extrabold tracking-tight">
          {title}
        </h1>

        {description && (
          <p className="sm:mt-2 md:mt-4 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
            {description}
          </p>
        )}

        {children && (
          <div className="mt-4 md:mt-6">
            {children}
          </div>
        )}
      </div>
    </div>
  );
};

export default PageHero;