// src/app/layout.tsx
import { ReactNode, Suspense } from 'react';
import LayoutWrapper from '@/src/components/providers/LayoutWrapper';
import PageLoading from '@/src/components/ui/page-loading/PageLoading';
import "./globals.css";

export const metadata = {
  title: "ناز هازا 🌹🪴🍁 Naz Haza",
  description: "بهترین فروشگاه آنلاین",
  manifest: "/favicon/site.webmanifest",

  icons: {
    icon: [
      {
        url: "/favicon/favicon.ico",
      },
      {
        url: "/favicon/favicon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
    ],
    apple: "/favicon/apple-touch-icon.png",
    shortcut: "/favicon/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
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