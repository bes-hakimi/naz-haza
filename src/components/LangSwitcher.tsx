"use client";

import { useRouter, usePathname } from "next/navigation";

export default function LangSwitcher() {
  const router = useRouter();
  const pathname = usePathname();

  const changeLang = (lang: string) => {
    const newPath = `/${lang}${pathname.replace(/^\/(en|fa)/, "")}`;
    router.push(newPath);
  };

  return (
    <div className="flex gap-2">
      <button onClick={() => changeLang("en")}>EN</button>
      <button onClick={() => changeLang("fa")}>FA</button>
    </div>
  );
}