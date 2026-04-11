"use client";

import Image from "next/image";
import Link from "next/link";
import LangSwitcher from "../LangSwitcher";
import { useTranslations } from "next-intl";

const Navbar = () => {
  const t = useTranslations("Navbar");

  const menuItems = [
    { key: "home", href: "/" },
    { key: "menu", href: "/menu" },
    { key: "about", href: "/about" },
    { key: "contact", href: "/contact" },
  ];

  return (
    <nav className="w-full bg-white shadow-md py-4 px-8 flex justify-between items-center">
      
      {/* Logo + Language */}
      <div className="flex items-center gap-4">
        <Image
          src="/images/logo/logo.png"
          alt="Gull Yakh logo"
          width={60}
          height={48}
        />
        <LangSwitcher />
      </div>

      {/* Menu */}
      <ul className="flex gap-6 text-gray-700">
        {menuItems.map((item) => (
          <li key={item.key}>
            <Link
              href={item.href}
              className="hover:text-primary-500 cursor-pointer transition"
            >
              {t(item.key)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;