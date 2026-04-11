"use client";

import { useRouter, usePathname } from "next/navigation";

export default function LangSwitcher() {
  const router = useRouter();
  const pathname = usePathname();

  const changeLang = (lang: string) => {
    const newPath = `/${lang}${pathname.replace(/^\/(en|fa)/, "")}`;
    router.push(newPath);
  };

  const currentLang = pathname.startsWith("/fa") ? "fa" : "en";

  return (
    <div className="flex items-center gap-1 rounded-full bg-white/5 backdrop-blur-xl border border-gray-200">
      {["en", "fa"].map((lang) => {
        const active = currentLang === lang;

        return (
          <button
            key={lang}
            onClick={() => changeLang(lang)}
            className={`
              relative px-5 py-1.5 text-sm font-semibold rounded-full transition-all duration-300
              tracking-wide
              ${
                active
                  ? "bg-primary-600 text-white scale-105"
                  : "text-black/70 hover:text-primary-600"
              }
            `}
          >
            {lang.toUpperCase()}

            {/* glow effect using your brand color */}
            {active && (
              <span className="absolute inset-0 rounded-full bg-primary-500/20 blur-md -z-10"></span>
            )}
          </button>
        );
      })}
    </div>
  );
}