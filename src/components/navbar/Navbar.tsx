"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import LangSwitcher from "../LangSwitcher";
import ThemeToggle from "./ThemeToggle";
import NavbarMenu from "./NavbarMenu";
import AuthProfileButton from "./AuthProfileButton";

const Navbar = () => {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 10) {
        setShow(true);
      } else {
        setShow(currentScrollY < lastScrollY);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`
      fixed top-0 left-0 w-full z-50
      border-b border-gray-100 dark:border-gray-700
      bg-white/90 dark:bg-black backdrop-blur-md
      transition-transform duration-300
      ${show ? "translate-y-0" : "-translate-y-full"}
    `}
    >
      <div className="w-[90%] mx-auto h-14 md:h-20 flex items-center justify-between">

        {/* LEFT */}
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
          <Image
            src="/images/logo/logo.png"
            alt="Gull Yakh logo"
            width={60}
            height={48}
            priority
            className="h-auto w-10 sm:w-12 md:w-14 lg:w-16"
          />

          {/* Desktop only: Lang + Theme */}
          <div className="hidden md:flex items-center gap-3">
            <LangSwitcher />
            <ThemeToggle />
          </div>
        </div>

        {/* CENTER */}
        <div className="flex items-center">
          {/* Mobile center */}
          <div className="flex md:hidden items-center gap-3 absolute left-1/2 -translate-x-1/2">
            <LangSwitcher />
            <ThemeToggle />
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex">
            <NavbarMenu />
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">
          <AuthProfileButton />
        </div>

      </div>
    </nav>
  );
};

export default Navbar;