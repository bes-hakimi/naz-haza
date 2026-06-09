
'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import PageLoading from '../ui/page-loading/PageLoading';

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // وقتی مسیر عوض شد، لودینگ رو فعال کن
    setLoading(true);
    
    // وقتی صفحه کامل لود شد، لودینگ رو غیرفعال کن
    const handleLoad = () => {
      setLoading(false);
    };

    // اگر صفحه قبلاً لود شده بود
    if (document.readyState === 'complete') {
      setLoading(false);
    } else {
      window.addEventListener('load', handleLoad);
      return () => window.removeEventListener('load', handleLoad);
    }
  }, [pathname]);

  if (loading) {
    return <PageLoading />;
  }

  return <>{children}</>;
}