import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";

const locales = ["en", "fa"] as const;

export default getRequestConfig(async ({ locale }) => {
  const currentLocale = locale ?? "en";

  if (!locales.includes(currentLocale as "en" | "fa")) {
    notFound();
  }

  try {
    const home = (
      await import(`../language/${currentLocale}/home.${currentLocale}.json`)
    ).default;

    const about = (
      await import(`../language/${currentLocale}/about.${currentLocale}.json`)
    ).default;

    const menu = (
      await import(`../language/${currentLocale}/menu.${currentLocale}.json`)
    ).default;

    const contact = (
      await import(`../language/${currentLocale}/contact.${currentLocale}.json`)
    ).default;

    const cart = (
      await import(`../language/${currentLocale}/cart.${currentLocale}.json`)
    ).default;

    const wishlist = (
      await import(`../language/${currentLocale}/wishlist.${currentLocale}.json`)
    ).default;
    const auth = (
      await import(`../language/${currentLocale}/auth.${currentLocale}.json`)
    ).default;
    const authAction = (
      await import(`../language/${currentLocale}/authAction.${currentLocale}.json`)
    ).default;


    return {
      locale: currentLocale,
      messages: {
        ...home,
        ...about,
        ...menu,
        ...contact,
        ...cart,
        ...wishlist,
        ...auth,
        ...authAction,
      },
    };
  } catch {
    notFound();
  }
});
