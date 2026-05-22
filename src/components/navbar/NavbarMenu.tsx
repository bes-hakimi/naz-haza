"use client";

import { useTranslations } from "next-intl";
import { NAVBAR_ITEMS } from "./constant/navbar";
import NavbarItem from "./NavbarItem";

const NavbarMenu = () => {
  const t = useTranslations("Navbar");

  return (
    <ul className="hidden md:flex items-center gap-2">
      {NAVBAR_ITEMS.map((item) => (
        <li key={item.key}>
          <NavbarItem
            href={item.href}
            label={t(item.key)}
          />
        </li>
      ))}
    </ul>
  );
};

export default NavbarMenu;