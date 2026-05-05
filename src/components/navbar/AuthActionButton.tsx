// src/components/navbar/AuthActionButton.tsx
"use client";

import Link from "next/link";
import { LogIn, LogOut } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Button from "@/src/components/ui/Button";
import { useAuth } from "@/src/context/AuthContext";

const AuthActionButton = () => {
  const { isLoggedIn, logout } = useAuth();
  const locale = useLocale();
  const t = useTranslations("authAction");

  if (isLoggedIn) {
    return (
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={logout}
        leftIcon={<LogOut size={16} />}
        className="rounded-full border-primary-200 px-5 text-primary-600 hover:bg-primary-50"
      >
        {t("logout")}
      </Button>
    );
  }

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
};

export default AuthActionButton;
