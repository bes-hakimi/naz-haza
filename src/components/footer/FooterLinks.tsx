"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { NAVBAR_ITEMS } from "@/src/components/navbar/constant/navbar";

const FooterLinks = () => {
  const t = useTranslations("Navbar");

  return (
    <div>
      <h3 className="mb-4 font-semibold text-white">
        {t("quickLinks")}
      </h3>

      <ul className="space-y-2 text-sm">
        {NAVBAR_ITEMS.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="transition hover:text-primary-500"
            >
              {t(item.key)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterLinks;