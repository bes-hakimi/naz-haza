"use client";

import { useRouter, usePathname } from "next/navigation";
import clsx from "clsx";

export default function LangSwitcher() {
  const router = useRouter();
  const pathname = usePathname();

  const changeLang = (lang: string) => {
    const newPath = `/${lang}${pathname.replace(
      /^\/(en|fa)/,
      ""
    )}`;

    router.push(newPath);
  };

  const currentLang =
    pathname.startsWith("/fa") ? "fa" : "en";

  return (
    <div
      className="
        flex items-center gap-1
        rounded-full
        border border-gray-200 dark:border-gray-500
        bg-white/5
        p-0.5 sm:p-1
        backdrop-blur-xl
      "
    >
      {["en", "fa"].map((lang) => {
        const active = currentLang === lang;

        return (
          <button
            key={lang}
            onClick={() => changeLang(lang)}
            className={clsx(
              `
              relative
              rounded-full
              font-semibold
              tracking-wide
              transition-all duration-300

              px-3 py-1
              text-xs

              sm:px-4 sm:py-1.5
              sm:text-sm

              md:px-5
              `,
              active
                ? "scale-105 bg-primary-600 text-white"
                : "text-black/70 dark:text-gray-300 hover:text-primary-600"
            )}
          >
            {lang.toUpperCase()}

            {active && (
              <span
                className="
                  absolute inset-0
                  -z-10
                  rounded-full
                  bg-primary-500/20
                  blur-md
                "
              />
            )}
          </button>
        );
      })}
    </div>
  );
}