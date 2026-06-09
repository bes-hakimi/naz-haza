// src/app/layout.tsx
import { ReactNode, Suspense } from 'react';
import LayoutWrapper from '@/src/components/providers/LayoutWrapper';
import PageLoading from '@/src/components/ui/page-loading/PageLoading';
import "./globals.css";

export const metadata = {
  manifest: "/favicon/manifest.webmanifest",
  title: "فروشگاه شما",
  description: "بهترین فروشگاه آنلاین",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Suspense fallback={<PageLoading />}>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </Suspense>
      </body>
    </html>
  );
}