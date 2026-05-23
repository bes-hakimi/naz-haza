"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import clsx from "clsx";

const ThemeToggle = () => {
  const { theme, setTheme, resolvedTheme } = useTheme();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle theme"
        className="
          flex items-center justify-center
          h-9 w-9
          sm:h-10 sm:w-10
          md:h-11 md:w-11
          rounded-full
          border border-gray-200 
          bg-white text-gray-700
        "
      >
        <Sun className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
      </button>
    );
  }

  const isDark =
    (theme === "system" ? resolvedTheme : theme) === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={
        isDark
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      className={clsx(
        `
        flex items-center justify-center
        h-7 w-7
        sm:h-9 sm:w-9
        md:h-10 md:w-10
        rounded-full
        border
        transition-all duration-300
        hover:scale-105
        active:scale-95 
        `,
        "border-gray-200 bg-white text-gray-700 hover:border-primary-400 hover:text-primary-600",
        "dark:border-gray-500 dark:bg-neutral-900 dark:text-gray-100 dark:hover:border-primary-500"
      )}
    >
      {isDark ? (
        <Sun
          className="h-4 w-4 md:h-5 md:w-5"
          strokeWidth={2.2}
        />
      ) : (
        <Moon
          className="h-4 w-4 md:h-5 md:w-5"
          strokeWidth={2.2}
        />
      )}
    </button>
  );
};

export default ThemeToggle;