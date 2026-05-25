import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  manifest: "/favicon/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
