"use client";

import { CheckCircle2, Download, Info, AlertTriangle, XCircle } from "lucide-react";
import { useLocale } from "next-intl";
import Button from "@/src/components/ui/Button";
import clsx from "clsx";

type Status =
  | "idle"
  | "installable"
  | "installed"
  | "already-installed"
  | "unsupported"
  | "dismissed"
  | "error";

interface InstallAppPopoverProps {
  isOpen: boolean;
  status: Status;
  title: string;
  description: string;
  actionLabel?: string;
  onInstall?: () => void;
  errorMessage?: string;
}

const statusConfig: Record<
  Status,
  {
    icon: React.ReactNode;
    tone: string;
  }
> = {
  idle: {
    icon: <Info size={18} />,
    tone: "bg-primary-50 dark:bg-gray-900 text-primary-700 dark:text-primary-300 border-primary-100 dark:border-gray-600",
  },
  installable: {
    icon: <Download size={18} />,
    tone: "bg-primary-50 dark:bg-gray-900 text-primary-700 dark:text-primary-300 border-primary-100 dark:border-gray-600",
  },
  installed: {
    icon: <CheckCircle2 size={18} />,
    tone: "bg-success-50 dark:bg-gray-900 text-success-700 dark:text-success-300 border-success-100 dark:border-gray-600",
  },
  "already-installed": {
    icon: <CheckCircle2 size={18} />,
    tone: "bg-success-50 dark:bg-gray-900 text-success-700 dark:text-success-300 border-success-100 dark:border-gray-600",
  },
  unsupported: {
    icon: <Info size={18} />,
    tone: "bg-secondary-50 dark:bg-gray-900 text-secondary-800 dark:text-secondary-300 border-secondary-100 dark:border-gray-600",
  },
  dismissed: {
    icon: <AlertTriangle size={18} />,
    tone: "bg-secondary-50 dark:bg-gray-900 text-secondary-800 dark:text-secondary-300 border-secondary-100 dark:border-gray-600",
  },
  error: {
    icon: <XCircle size={18} />,
    tone: "bg-error-50 dark:bg-gray-900 text-error-700 dark:text-error-300 border-error-100 dark:border-gray-600",
  },
};

const InstallAppPopover = ({
  isOpen,
  status,
  title,
  description,
  actionLabel,
  onInstall,
  errorMessage,
}: InstallAppPopoverProps) => {
  const locale = useLocale();
  const isRTL = locale === "fa";

  if (!isOpen) return null;

  const config = statusConfig[status];

  return (
    <div
      className={clsx(
        "absolute top-full z-200 mt-3 w-64 md:w-[320px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-lg border border-white/70 dark:border-gray-700 bg-white/95 dark:bg-gray-800 p-2 md:p-4 shadow-[0_20px_60px_rgba(0,0,0,0.14)] backdrop-blur-xl",
        isRTL ? "left-0" : "right-0"
      )}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className={`rounded-lg border p-2 md:p-4 ${config.tone}`}>
        <div className="flex items-start gap-3">
          <div className="mt-0.5 shrink-0">{config.icon}</div>

          <div className="min-w-0">
            <h3 className="text-xs md:text-sm font-bold">{title}</h3>
            <p className="mt-1 text-xs md:text-sm leading-6">{description}</p>

            {status === "error" && errorMessage ? (
              <p className="mt-2 text-xs opacity-80">{errorMessage}</p>
            ) : null}
          </div>
        </div>
      </div>

      {status === "installable" && onInstall && actionLabel ? (
        <div className="mt-4">
          <Button
            type="button"
            size="sm"
            fullWidth
            leftIcon={<Download size={16} />}
            onClick={onInstall}
            className="rounded-full"
          >
            {actionLabel}
          </Button>
        </div>
      ) : null}
    </div>
  );
};

export default InstallAppPopover;
