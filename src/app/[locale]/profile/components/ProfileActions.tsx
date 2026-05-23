
"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import Button from "@/src/components/ui/Button";
import { useAuth } from "@/src/context/AuthContext";

const ProfileActions = () => {
  const t = useTranslations("profile");
  const locale = useLocale();
  const router = useRouter();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push(`/${locale}/login`);
  };

  return (
    <div className="flex flex-wrap gap-3">
      <Button onClick={() => router.push(`/${locale}/cart`)}>
        {t("actions.viewCart")}
      </Button>

      <Button
        variant="secondary"
        onClick={() => router.push(`/${locale}/wishlist`)}
      >
        {t("actions.viewWishlist")}
      </Button>

      <Button variant="outline" onClick={handleLogout} className="dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-700">
        {t("actions.logout")}
      </Button>
    </div>
  );
};

export default ProfileActions;
