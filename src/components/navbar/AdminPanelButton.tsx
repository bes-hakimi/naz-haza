"use client";

import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { useTranslations } from "next-intl";

import Button from "@/src/components/ui/Button";

const AdminPanelButton = () => {
  const t = useTranslations("adminPanelButton");

  return (
    <Link href="/admin/dashboard">
      <Button
        variant="outline"
        size="sm"
        leftIcon={<LayoutDashboard size={16} />}
        className="
            gap-2
          rounded-full
          border-primary-200
          text-primary-600
          hover:bg-primary-50
          dark:border-gray-700
          dark:text-primary-300
          dark:hover:bg-gray-800
        "
      >
        {t("title")}
      </Button>
    </Link>
  );
};

export default AdminPanelButton;