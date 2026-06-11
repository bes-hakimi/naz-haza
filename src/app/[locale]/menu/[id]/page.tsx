// src/app/[locale]/items/[id]/page.tsx
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { foods } from "@/src/data/products";
import { drinks } from "@/src/data/drink";
import ProductDetailsContent from "./components/ProductDetailsContent";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ locale: "en" | "fa"; id: string }>;
}) {
  const { locale, id } = await params;

  setRequestLocale(locale);
  await getTranslations("productDetails");

  const allItems = [...foods, ...drinks];
  const item = allItems.find((entry) => entry.id === id);

  if (!item) {
    notFound();
  }

  return <ProductDetailsContent item={item} />;
}
