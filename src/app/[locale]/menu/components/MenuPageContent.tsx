// src/components/menu/MenuPageContent.tsx
"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { foods } from "@/src/data/food";
import { drinks } from "@/src/data/drink";
import { Items } from "@/src/types/item";
import type { Locale } from "@/src/types/locale";
import MenuHero from "./MenuHero";
import MenuFilters from "./MenuFilters";
import MenuGrid from "./MenuGrid";
import MenuEmpty from "./MenuEmpty";
import { SelectOption } from "@/src/components/ui/CustomSelect";

type MenuType = "all" | "foods" | "drinks";
type SortType = "default" | "price-low" | "price-high" | "newest";

type MenuItem = Items & {
    menuType: "foods" | "drinks";
};

const categoryLabels: Record<string, { en: string; fa: string }> = {
    "Cold Drinks": { en: "Cold Drinks", fa: "نوشیدنی‌های سرد" },
    Shakes: { en: "Shakes", fa: "شیک‌ها" },
    Coffee: { en: "Coffee", fa: "قهوه" },
    "Hot Drinks": { en: "Hot Drinks", fa: "نوشیدنی‌های گرم" },
    Juices: { en: "Juices", fa: "آب‌میوه‌ها" },
    Water: { en: "Water", fa: "آب" },

    Main: { en: "Main", fa: "غذای اصلی" },
    Traditional: { en: "Traditional", fa: "سنتی" },
    Snack: { en: "Snack", fa: "میان‌وعده" },
    Soup: { en: "Soup", fa: "سوپ" },
    Vegetarian: { en: "Vegetarian", fa: "گیاهی" },
    Dessert: { en: "Dessert", fa: "دسر" },
};


const allItems: MenuItem[] = [
    ...foods.map((item) => ({ ...item, menuType: "foods" as const })),
    ...drinks.map((item) => ({ ...item, menuType: "drinks" as const })),
];

const getCategoryLabel = (category: string, locale: Locale) => {
    return categoryLabels[category]?.[locale] ?? category;
};

const MenuPageContent = () => {
    const t = useTranslations("menu");
    const locale = useLocale() as Locale;

    const [search, setSearch] = useState("");
    const [type, setType] = useState<MenuType>("all");
    const [category, setCategory] = useState("all");
    const [onlyNew, setOnlyNew] = useState(false);
    const [sort, setSort] = useState<SortType>("default");

    const categories = useMemo(() => {
        return Array.from(new Set(allItems.map((item) => item.category)));
    }, []);

    const typeOptions: SelectOption[] = [
        { label: t("filters.types.all"), value: "all" },
        { label: t("filters.types.foods"), value: "foods" },
        { label: t("filters.types.drinks"), value: "drinks" },
    ];

    const categoryOptions: SelectOption[] = [
        { label: t("filters.allCategories"), value: "all" },
        ...categories.map((itemCategory) => ({
            label: getCategoryLabel(itemCategory, locale),
            value: itemCategory,
        })),
    ];

    const sortOptions: SelectOption[] = [
        { label: t("filters.sortOptions.default"), value: "default" },
        { label: t("filters.sortOptions.priceLow"), value: "price-low" },
        { label: t("filters.sortOptions.priceHigh"), value: "price-high" },
        { label: t("filters.sortOptions.newest"), value: "newest" },
    ];

    const filteredItems = useMemo(() => {
        let items = [...allItems];

        if (type !== "all") {
            items = items.filter((item) => item.menuType === type);
        }

        if (category !== "all") {
            items = items.filter((item) => item.category === category);
        }

        if (onlyNew) {
            items = items.filter((item) => item.isNew);
        }

        if (search.trim()) {
            const query = search.toLowerCase();
            items = items.filter((item) => {
                const name = item.name[locale].toLowerCase();
                const description = item.description[locale].toLowerCase();
                return name.includes(query) || description.includes(query);
            });
        }

        if (sort === "price-low") {
            items.sort((a, b) => a.price - b.price);
        }

        if (sort === "price-high") {
            items.sort((a, b) => b.price - a.price);
        }

        if (sort === "newest") {
            items.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        }

        return items;
    }, [search, type, category, onlyNew, sort, locale]);

    return (
       <main className="min-h-screen bg-[linear-gradient(to_bottom,#fff8f1_0%,#ffffff_35%,#fef2f2_100%)]">
            <section className="mx-auto w-full ">
                <MenuHero
                    badge={t("badge")}
                    title={t("title")}
                    description={t("description")}
                />

                <MenuFilters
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
                        <MenuGrid items={filteredItems} />
                    ) : (
                        <MenuEmpty
                            title={t("empty.title")}
                            description={t("empty.description")}
                        />
                    )}
                </section>
            </section>
        </main>
    );
};

export default MenuPageContent;
