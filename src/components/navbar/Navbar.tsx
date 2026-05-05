"use client";

import Image from "next/image";
import Link from "next/link";
import LangSwitcher from "../LangSwitcher";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import AuthActionButton from "./AuthActionButton";

const Navbar = () => {
  const t = useTranslations("Navbar");

  const menuItems = [
    { key: "home", href: "/" },
    { key: "menu", href: "/menu" },
    { key: "about", href: "/about" },
    { key: "contact", href: "/contact" },
  ];

  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 10) {
        setShow(true);
      } else if (currentScrollY < lastScrollY) {
        setShow(true);
      } else {
        setShow(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full bg-white shadow-md py-4 px-8 flex justify-between items-center z-50 transition-transform duration-300 ${
        show ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* Logo + Language */}
      <div className="flex items-center gap-4">
        <Image
          src="/images/logo/logo.png"
          alt="Gull Yakh logo"
          width={60}
          height={48}
        />
        <LangSwitcher />
        <ThemeToggle />
        <AuthActionButton />
      </div>

      {/* Menu */}
      <ul className="flex gap-6 text-gray-700">
        {menuItems.map((item) => (
          <li key={item.key}>
            <Link
              href={item.href}
              className="hover:text-primary-500 transition"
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