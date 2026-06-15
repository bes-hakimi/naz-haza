// src/app/[locale]/items/[id]/page.tsx
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { products } from "@/src/data/products";
import ProductDetailsContent from "./components/ProductDetailsContent";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ locale: "en" | "fa"; id: string }>;
}) {
  const { locale, id } = await params;

  setRequestLocale(locale);
  await getTranslations("productDetails");

  const product = products.find((entry) => entry.id === id);

  if (!product) {
    notFound();
  }

  return <ProductDetailsContent product={product} />;
}