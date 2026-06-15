import Navbar from "@/src/components/navbar/Navbar";
import { NextIntlClientProvider } from "next-intl";
import { ReactNode } from "react";
import ThemeProvider from "@/src/context/ThemeProvider";
import Footer from "@/src/components/footer/Footer";
import { CartProvider } from "@/src/context/CartContext";
import FloatingCartButton from "@/src/components/floating/FloatingCartButton";
import FloatingWishlistButton from "@/src/components/floating/FloatingWishlistButton";
import { WishlistProvider } from "@/src/context/WishlistContext";
import { AuthProvider } from "@/src/context/AuthContext";
import MobileBottomNav from "@/src/components/navbar/MobileBottomNav";
import { getMessages } from "@/src/i18n/getMessages";
import RegisterServiceWorker from "@/src/components/pwa/RegisterServiceWorker";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const messages = await getMessages(locale);

  return (
    <AuthProvider>
      <WishlistProvider>
        <CartProvider>
          {/* <ThemeProvider> */}
            <NextIntlClientProvider locale={locale} messages={messages}>
              <div dir={locale === "fa" ? "rtl" : "ltr"}>
                <RegisterServiceWorker />
                <Navbar />
                <FloatingCartButton />
                <FloatingWishlistButton />
                <MobileBottomNav />
                <div className="mx-auto w-[95%] md:w-[80%] space-y-5 md:space-y-10 pt-10 pb-5 md:py-10 md:pb-10">
                  {children}
                </div>
                <Footer />
              </div>
            </NextIntlClientProvider>
          {/* </ThemeProvider> */}
        </CartProvider>
      </WishlistProvider>
    </AuthProvider>
  );
}
