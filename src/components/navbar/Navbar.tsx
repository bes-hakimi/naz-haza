"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import LangSwitcher from "../LangSwitcher";
import ThemeToggle from "./ThemeToggle";
import NavbarMenu from "./NavbarMenu";
import AuthProfileButton from "./AuthProfileButton";
import InstallAppButton from "@/src/components/pwa/InstallAppButton";
import AdminPanelButton from "./AdminPanelButton";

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

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`
        fixed top-0 left-0 z-50 w-full
        border-b border-gray-100 bg-white/90 backdrop-blur-md
        transition-transform duration-300
        dark:border-gray-700 dark:bg-black/90
        ${show ? "translate-y-0" : "-translate-y-full"}
      `}
    >
      <div className="mx-auto w-[92%]">
        <div className="flex h-14 items-center justify-between md:h-20">
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            <Image
              src="/images/logo/logo.png"
              alt="Gull Yakh logo"
              width={60}
              height={48}
              priority
              className="h-auto w-10 sm:w-12 md:w-14 lg:w-16"
            />

            <div className="hidden md:flex items-center gap-3">
              <LangSwitcher />
              <ThemeToggle />
            </div>
          </div>

          <div className="hidden md:flex items-center">
            <NavbarMenu />
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <AdminPanelButton />
            <InstallAppButton />
            <AuthProfileButton />
          </div>
        </div>

        <div className="flex items-center justify-center border-t pt-2 border-t-gray-300 gap-3 pb-3 md:hidden">
          <LangSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
