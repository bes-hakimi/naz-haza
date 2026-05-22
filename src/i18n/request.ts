import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import { getMessages } from "./getMessages";

const locales = ["en", "fa"] as const;

export default getRequestConfig(async ({ locale }) => {
  const currentLocale = locale ?? "en";

  if (!locales.includes(currentLocale as "en" | "fa")) {
    notFound();
  }

  return {
    locale: currentLocale,
    messages: await getMessages(currentLocale),
  };
});
