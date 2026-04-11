import type { Locale } from "@/src/types/locale";

export function formatPrice(price: number, locale: Locale) {
  if (locale === "fa") {
    return `${price.toLocaleString("fa-AF")} افغانی`;
  }

  return `$${price.toLocaleString("en-US")}`;
}