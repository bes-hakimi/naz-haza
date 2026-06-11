// src/i18n/getMessages.ts
export async function getMessages(locale: string) {
  try {
    const home = (await import(`../language/${locale}/home.${locale}.json`)).default;
    const about = (await import(`../language/${locale}/about.${locale}.json`)).default;
    const shop = (await import(`../language/${locale}/shop.${locale}.json`)).default;
    const contact = (await import(`../language/${locale}/contact.${locale}.json`)).default;
    const cart = (await import(`../language/${locale}/cart.${locale}.json`)).default;
    const wishlist = (await import(`../language/${locale}/wishlist.${locale}.json`)).default;
    const auth = (await import(`../language/${locale}/auth.${locale}.json`)).default;
    const authProfile = (await import(`../language/${locale}/authProfile.${locale}.json`)).default;
    const profile = (await import(`../language/${locale}/profile.${locale}.json`)).default;
    const productDetails = (await import(`../language/${locale}/productDetails.${locale}.json`)).default;
    const mobileNav = (await import(`../language/${locale}/mobileNav.${locale}.json`)).default;
    const installApp = (await import(`../language/${locale}/installApp.${locale}.json`)).default;
    const adminPanelButton = (await import(`../language/${locale}/adminPanelButton.${locale}.json`)).default;

    return {
      ...home,
      ...about,
      ...shop,
      ...contact,
      ...cart,
      ...wishlist,
      ...auth,
      ...authProfile,
      ...profile,
      ...productDetails,
      ...mobileNav,
      ...installApp,
      ...adminPanelButton,
    };
  } catch (error) {
    console.error("getMessages error:", locale, error);
    throw error;
  }
}
