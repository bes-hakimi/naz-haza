// src/components/navbar/AuthProfileButton.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, LogIn, LogOut, User } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Button from "@/src/components/ui/Button";
import { useAuth } from "@/src/context/AuthContext";
import clsx from "clsx";

const AuthProfileButton = () => {
  const { isLoggedIn, logout } = useAuth();
  const locale = useLocale();
  const t = useTranslations("authProfile");
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!isLoggedIn) {
    return (
      <Link href={`/${locale}/login`}>
        <Button
          type="button"
          variant="primary"
          size="sm"
          leftIcon={<LogIn size={16} />}
          className="rounded-full px-5"
        >
          {t("login")}
        </Button>
      </Link>
    );
  }

  return (
    <div ref={wrapperRef} className="relative">
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setOpen((prev) => !prev)}
        leftIcon={<User size={16} />}
        rightIcon={
          <ChevronDown
            size={16}
            className={clsx("transition-transform", open && "rotate-180")}
          />
        }
        className="rounded-full border-primary-200 px-5 text-primary-600 hover:bg-primary-50"
      >
        {t("profile")}
      </Button>

      <div
        className={clsx(
          "absolute right-0 top-full z-50 mt-3 w-48 overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-xl transition-all",
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        )}
      >
        <Link
          href={`/${locale}/profile`}
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 transition hover:bg-primary-50 hover:text-primary-600"
        >
          <User size={16} />
          {t("profile")}
        </Link>

        <button
          type="button"
          onClick={() => {
            logout();
            setOpen(false);
          }}
          className="flex w-full items-center gap-3 px-4 py-3 text-sm text-gray-700 transition hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={16} />
          {t("logout")}
        </button>
      </div>
    </div>
  );
};

export default AuthProfileButton;
