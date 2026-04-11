// src/components/menu/MenuTabs.tsx
"use client";

import clsx from "clsx";
import { useTranslations } from "next-intl";

interface Props {
  activeTab: "foods" | "drinks";
  onChange: (tab: "foods" | "drinks") => void;
}

const MenuTabs = ({ activeTab, onChange }: Props) => {
  const t = useTranslations("menu");

  const tabs: Array<{ key: "foods" | "drinks"; label: string }> = [
    { key: "foods", label: t("tabs.foods") },
    { key: "drinks", label: t("tabs.drinks") },
  ];

  return (
    <div className="mt-8 flex w-full justify-center">
      <div className="inline-flex rounded-2xl border border-primary-100 bg-white p-2 shadow-md">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => onChange(tab.key)}
            className={clsx(
              "rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300 sm:text-base",
              activeTab === tab.key
                ? "bg-primary-600 text-white shadow-lg"
                : "text-gray-600 hover:bg-primary-50 hover:text-primary-700"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MenuTabs;
