// src/hooks/usePwaInstall.ts
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
}

type InstallStatus =
  | "idle"
  | "installable"
  | "installed"
  | "already-installed"
  | "unsupported"
  | "dismissed"
  | "error";

const isStandalone = () => {
  if (typeof window === "undefined") return false;

  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    // iOS Safari
    // @ts-expect-error legacy iOS safari property
    window.navigator.standalone === true
  );
};

export const usePwaInstall = () => {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [status, setStatus] = useState<InstallStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (isStandalone()) {
      setStatus("already-installed");
      return;
    }

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
      setStatus("installable");
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setStatus("installed");
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    const isIos =
      /iphone|ipad|ipod/i.test(window.navigator.userAgent) &&
      !/CriOS|FxiOS|EdgiOS/i.test(window.navigator.userAgent);

    if (!isStandalone() && !deferredPrompt && isIos) {
      setStatus("unsupported");
    }

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, [deferredPrompt]);

  const install = useCallback(async () => {
    if (isStandalone()) {
      setStatus("already-installed");
      return;
    }

    if (!deferredPrompt) {
      setStatus("unsupported");
      return;
    }

    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;

      if (choice.outcome === "accepted") {
        setStatus("installed");
      } else {
        setStatus("dismissed");
      }

      setDeferredPrompt(null);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Unknown install error"
      );
    }
  }, [deferredPrompt]);

  return useMemo(
    () => ({
      install,
      status,
      errorMessage,
      canInstall: status === "installable",
      isInstalled:
        status === "installed" || status === "already-installed",
    }),
    [install, status, errorMessage]
  );
};
