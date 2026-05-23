// src/components/ui/CustomSelect.tsx
"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocale } from "next-intl";
import clsx from "clsx";

export interface SelectOption {
  label: string;
  value: string;
}

interface CustomSelectProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

const CustomSelect = ({
  label,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  className = "",
  disabled = false,
}: CustomSelectProps) => {
  const locale = useLocale();
  const isRTL = locale === "fa";

  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = useMemo(
    () => options.find((option) => option.value === value),
    [options, value]
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={clsx("relative", className)}>
      {label ? (
        <label className="mb-1 md:mb-2 block text-xs md:text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      ) : null}

      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen((prev) => !prev)}
        className={clsx(
          "flex h-10 md:h-12 w-full items-center justify-between rounded-lg md:rounded-xl border dark:border-gray-600 bg-white dark:bg-gray-800 px-4 text-sm text-gray-800 dark:text-gray-300 shadow-sm transition",
          "focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:focus:ring-gray-500",
          disabled
            ? "cursor-not-allowed border-gray-200 bg-gray-100  text-gray-400 "
            : "border-gray-200 hover:border-primary-400 dark:hover:border-gray-500",
          isOpen && "border-primary-500 dark:border-gray-800 ring-2 ring-primary-500/10 "
        )}
      >
        <span className={clsx("truncate", !selectedOption && "text-gray-400")}>
          {selectedOption?.label || placeholder}
        </span>

        <ChevronDown
          className={clsx(
            "h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>

      <div
        className={clsx(
          "absolute z-100 mt-2 w-full overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800  shadow-xl transition-all duration-200",
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-1 opacity-0"
        )}
      >
        <ul
          className="max-h-72 overflow-y-auto py-2"
          dir={isRTL ? "rtl" : "ltr"}
        >
          {options.map((option) => {
            const isSelected = option.value === value;

            return (
              <li key={option.value}>
                <button
                  type="button"
                  onClick={() => handleSelect(option.value)}
                  className={clsx(
                    "flex w-full items-center justify-between px-4 py-3 text-sm transition",
                    isSelected
                      ? "bg-primary-50 dark:bg-black text-primary-700 dark:text-primary-500"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                  )}
                >
                  <span className="truncate">{option.label}</span>

                  <Check
                    className={clsx(
                      "h-4 w-4 shrink-0",
                      isSelected ? "opacity-100 text-primary-600" : "opacity-0"
                    )}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default CustomSelect;
