"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { products } from "@/src/data/products";
import type { Locale } from "@/src/types/locale";
import ShopFilters from "./ShopFilters";
import ShopGrid from "./ShopGrid";
import ShopEmpty from "./ShopEmpty";
import { SelectOption } from "@/src/components/ui/CustomSelect";
import PageHero from "@/src/components/ui/PageHero";

type ProductType = "all" | "clothing" | "jewelry" | "accessories";
type SortType = "default" | "price-low" | "price-high" | "newest";

const ShopPageContent = () => {
  const t = useTranslations("shop");
  const locale = useLocale() as Locale;

  const [search, setSearch] = useState("");
  const [type, setType] = useState<ProductType>("all");
  const [category, setCategory] = useState("all");
  const [onlyNew, setOnlyNew] = useState(false);
  const [sort, setSort] = useState<SortType>("default");

  const categories = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.category)));
  }, []);

  const typeOptions: SelectOption[] = [
    { label: t("filters.types.all"), value: "all" },
    { label: t("filters.types.clothing"), value: "clothing" },
    { label: t("filters.types.jewelry"), value: "jewelry" },
    { label: t("filters.types.accessories"), value: "accessories" },
  ];

  const categoryOptions: SelectOption[] = [
    { label: t("filters.allCategories"), value: "all" },
    ...categories.map((cat) => ({
      label: t(`categories.${cat}`), // ✅ استفاده از ترجمه واقعی
      value: cat,
    })),
  ];

  const sortOptions: SelectOption[] = [
    { label: t("filters.sortOptions.default"), value: "default" },
    { label: t("filters.sortOptions.priceLow"), value: "price-low" },
    { label: t("filters.sortOptions.priceHigh"), value: "price-high" },
    { label: t("filters.sortOptions.newest"), value: "newest" },
  ];

  const filteredItems = useMemo(() => {
    let items = [...products];

    if (type !== "all") {
      if (type === "clothing") {
        items = items.filter((p) =>
          ["Women's Clothing", "Men's Clothing", "Children's Clothing"].includes(p.category)
        );
      } else if (type === "jewelry") {
        items = items.filter((p) =>
          ["Silver Jewelry", "Khojeri (Gemstones)"].includes(p.category)
        );
      } else if (type === "accessories") {
        items = items.filter((p) => p.category === "Accessories");
      }
    }

    if (category !== "all") {
      items = items.filter((p) => p.category === category);
    }

    if (onlyNew) {
      items = items.filter((p) => p.isNew);
    }

    if (search.trim()) {
      const query = search.toLowerCase();
      items = items.filter((p) => {
        const name = p.name[locale].toLowerCase();
        const description = p.description[locale].toLowerCase();
        return name.includes(query) || description.includes(query);
      });
    }

    if (sort === "price-low")
      items.sort((a, b) => a.basePrice - b.basePrice);

    if (sort === "price-high")
      items.sort((a, b) => b.basePrice - a.basePrice);
    if (sort === "newest") items.sort((a, b) => Number(b.isNew) - Number(a.isNew));

    return items;
  }, [search, type, category, onlyNew, sort, locale]);

  return (
    <main>
      <section className="w-full">
        <PageHero
          badge={t("badge")}
          title={t("title")}
          description={t("description")}
        />

        <ShopFilters
          search={search}
          type={type}
          category={category}
          onlyNew={onlyNew}
          sort={sort}
          resultText={t("results", { count: filteredItems.length })}
          typeOptions={typeOptions}
          categoryOptions={categoryOptions}
          sortOptions={sortOptions}
          onSearchChange={setSearch}
          onTypeChange={setType}
          onCategoryChange={setCategory}
          onOnlyNewChange={setOnlyNew}
          onSortChange={setSort}
          labels={{
            title: t("filters.title"),
            search: t("filters.search"),
            searchPlaceholder: t("filters.searchPlaceholder"),
            type: t("filters.type"),
            category: t("filters.category"),
            sort: t("filters.sort"),
            onlyNew: t("filters.onlyNew"),
          }}
        />

        <section className="mt-8">
          {filteredItems.length ? (
            <ShopGrid items={filteredItems} />
          ) : (
            <ShopEmpty title={t("empty.title")} description={t("empty.description")} />
          )}
        </section>
      </section>
    </main>
  );
};

export default ShopPageContent;