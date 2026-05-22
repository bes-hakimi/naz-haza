"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import LangSwitcher from "../LangSwitcher";
import ThemeToggle from "./ThemeToggle";
import AuthActionButton from "./AuthProfileButton";
import NavbarMenu from "./NavbarMenu";
import ProfileButton from "./AuthProfileButton";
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
        border-b border-gray-100
        bg-white/90 backdrop-blur-md
        transition-transform duration-300
        ${show ? "translate-y-0" : "-translate-y-full"}
      `}
    >
      <div className="w-[90%] mx-auto h-20 flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-4">
          <Image
            src="/images/logo/logo.png"
            alt="Gull Yakh logo"
            width={60}
            height={48}
            priority
          />

          <LangSwitcher />
          <ThemeToggle />
        </div>

        {/* Center */}
        <NavbarMenu />

        {/* Right */}
        <div className="flex items-center gap-4">
          <AuthProfileButton />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;