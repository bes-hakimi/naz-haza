
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AppWindow, ChevronDown } from "lucide-react";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import Button from "@/src/components/ui/Button";
import { usePwaInstall } from "@/src/hooks/usePwaInstall";
import InstallAppPopover from "./InstallAppPopover";

const InstallAppButton = () => {
  const t = useTranslations("installApp");
  const { install, status, errorMessage, canInstall, isInstalled } =
    usePwaInstall();

  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const content = useMemo(() => {
    switch (status) {
      case "installable":
        return {
          title: t("popover.installable.title"),
          description: t("popover.installable.description"),
        };
      case "installed":
        return {
          title: t("popover.installed.title"),
          description: t("popover.installed.description"),
        };
      case "already-installed":
        return {
          title: t("popover.alreadyInstalled.title"),
          description: t("popover.alreadyInstalled.description"),
        };
      case "unsupported":
        return {
          title: t("popover.unsupported.title"),
          description: t("popover.unsupported.description"),
        };
      case "dismissed":
        return {
          title: t("popover.dismissed.title"),
          description: t("popover.dismissed.description"),
        };
      case "error":
        return {
          title: t("popover.error.title"),
          description: t("popover.error.description"),
        };
      default:
        return {
          title: t("popover.default.title"),
          description: t("popover.default.description"),
        };
    }
  }, [status, t]);

  return (
    <div ref={wrapperRef} className="relative">
      <Button
        type="button"
        variant={isInstalled ? "success" : "outline"}
        size="sm"
        onClick={() => setOpen((prev) => !prev)}
        leftIcon={<AppWindow size={16} />}
        rightIcon={
          <ChevronDown
            size={16}
            className={clsx("transition-transform", open && "rotate-180")}
          />
        }
        className={clsx(
          "rounded-full gap-1 md:gap-2",
          !isInstalled && "border-primary-200 text-primary-600 hover:bg-primary-50 dark:border-gray-700 dark:text-primary-300 dark:hover:bg-gray-800"
        )}
      >
        {isInstalled ? t("installed") : t("install")}
      </Button>

      <InstallAppPopover
        isOpen={open}
        status={status}
        title={content.title}
        description={content.description}
        actionLabel={canInstall ? t("action") : undefined}
        onInstall={canInstall ? install : undefined}
        errorMessage={errorMessage}
      />
    </div>
  );
};

export default InstallAppButton;
