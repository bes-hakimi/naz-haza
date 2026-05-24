"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import clsx from "clsx";

import { useCart } from "@/src/context/CartContext";
import { useWishlist } from "@/src/context/WishlistContext";
import { useAuth } from "@/src/context/AuthContext";

import { mobileNavItems } from "./constant/mobile-nav";

const MobileBottomNav = () => {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("mobileNav");

  const { itemCount } = useCart();
  const { count } = useWishlist();
  const { isLoggedIn } = useAuth();

  const profileHref = isLoggedIn
    ? `/${locale}/profile`
    : `/${locale}/login`;

  const items = mobileNavItems(
    locale,
    profileHref,
    count,
    itemCount
  );

  return (
    <nav className="fixed inset-x-0 bottom-4 z-120 px-2 md:hidden">
      <div className="mx-auto max-w-2xl rounded-2xl border border-white/60 bg-white/85 dark:bg-black/70 dark:border dark:border-gray-700 p-2 shadow-[0_20px_60px_rgba(252,5,112,0.18)] backdrop-blur-2xl">
        <ul className="grid grid-cols-7">
          {items.map((item) => {
            const Icon = item.icon;

            const isActive =
              pathname === item.href ||
              (item.href !== `/${locale}` &&
                pathname.startsWith(item.href));

            return (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className={clsx(
                    "relative flex flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 transition-all duration-300",
                    isActive
                      ? "bg-[linear-gradient(135deg,var(--color-primary-500)_0%,var(--color-primary-700)_100%)] text-white shadow-lg"
                      : "text-gray-500 hover:bg-primary-50 hover:text-primary-600"
                  )}
                >
                  <div className="relative">
                    <Icon size={20} strokeWidth={2.2} />

                    {item.badge > 0 && (
                      <span
                        className={clsx(
                          "absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-bold",
                          isActive
                            ? "bg-white text-primary-600"
                            : "bg-primary-500 text-white"
                        )}
                      >
                        {item.badge > 99 ? "99+" : item.badge}
                      </span>
                    )}
                  </div>

                  <span className="text-[10px] font-semibold">
                    {t(item.key)}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default MobileBottomNav;