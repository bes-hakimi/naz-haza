// src/components/navbar/ProfileIconButton.tsx
"use client";

import Link from "next/link";
import { User } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useAuth } from "@/src/context/AuthContext";

const ProfileButton = () => {
  const locale = useLocale();
  const t = useTranslations("profileButton");
  const { isLoggedIn } = useAuth();

  const href = isLoggedIn ? `/${locale}/profile` : `/${locale}/login`;

  return (
    <Link
      href={href}
      aria-label={isLoggedIn ? t("profile") : t("login")}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-200 bg-white text-primary-600 shadow-sm transition hover:bg-primary-50"
    >
      <User size={18} />
    </Link>
  );
};

export default ProfileButton ;
