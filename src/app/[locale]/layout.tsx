import Navbar from "@/src/components/navbar/Navbar";
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { ReactNode } from "react";
import ThemeProvider from "@/src/context/ThemeProvider";
import Footer from "@/src/components/footer/Footer";
import { CartProvider } from "@/src/context/CartContext";
import FloatingCartButton from "@/src/components/floating/FloatingCartButton";
import FloatingWishlistButton from "@/src/components/floating/FloatingWishlistButton";
import { WishlistProvider } from "@/src/context/WishlistContext";
import { AuthProvider } from "@/src/context/AuthContext";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  let messages;

  try {
    const home = (await import(`../../language/${locale}/home.${locale}.json`)).default;
    const about = (await import(`../../language/${locale}/about.${locale}.json`)).default;
    const menu = (await import(`../../language/${locale}/menu.${locale}.json`)).default;
    const contact = (await import(`../../language/${locale}/contact.${locale}.json`)).default;
    const cart = (await import(`../../language/${locale}/cart.${locale}.json`)).default;
    const wishlist = (await import(`../../language/${locale}/wishlist.${locale}.json`)).default;
    const auth = (await import(`../../language/${locale}/auth.${locale}.json`)).default;
    const authAction = (await import(`../../language/${locale}/authAction.${locale}.json`)).default;
    const profile = (await import(`../../language/${locale}/profile.${locale}.json`)).default;
    const productDetails = (await import(`../../language/${locale}/productDetails.${locale}.json`)).default;
    const profileButton = (await import(`../../language/${locale}/profileButton.${locale}.json`)).default;

    messages = {
      ...home,
      ...about,
      ...menu,
      ...contact,
      ...cart,
      ...wishlist,
      ...auth,
      ...authAction,
      ...profile,
      ...productDetails,
      ...profileButton,
    };
  } catch {
    notFound();
  }

  return (
    <AuthProvider>
      <WishlistProvider>
        <CartProvider>
          <ThemeProvider>
            <NextIntlClientProvider locale={locale} messages={messages}>
              <div dir={locale === "fa" ? "rtl" : "ltr"}>
                <Navbar />
                <FloatingCartButton />
                <FloatingWishlistButton />
                <div className="w-[80%] mx-auto py-10 space-y-10">{children}</div>
                <Footer />
              </div>
            </NextIntlClientProvider>
          </ThemeProvider>
        </CartProvider>
      </WishlistProvider>
    </AuthProvider>
  );
}
