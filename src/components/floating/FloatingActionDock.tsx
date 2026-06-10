// src/components/floating/FloatingActionDock.tsx
"use client";

import clsx from "clsx";
import Link from "next/link";
import { ReactNode } from "react";

interface FloatingActionDockProps {
  href: string;
  icon: ReactNode;
  count?: number;
  accentClassName?: string;
  className?: string;
}

const FloatingActionDock = ({
  href,
  icon,
  count = 0,
  accentClassName = "from-primary-500 to-primary-700",
  className,
}: FloatingActionDockProps) => {
  return (
    <Link
      href={href}
      className={clsx(
        "group hidden md:flex md:fixed right-4 top-1/2 z-120 -translate-y-1/2 items-center",
        className
      )}
    >
      <div className="relative">
        <div
          className={clsx(
            "relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl border border-primary-700 text-white backdrop-blur-xl transition-all duration-500 group-hover:h-15 group-hover:w-16",
            accentClassName
          )}
        >
          <div className="absolute inset-0 bg-primary-500" />
          <div className="relative z-10 transition-transform duration-500 group-hover:scale-105">
            {icon}
          </div>
        </div>

        <div className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-primary-500 px-2 text-xs font-bold text-white shadow-lg">
          {count}
        </div>

        <div className="absolute inset-0 -z-10 rounded-xl bg-black/20 blur-2xl transition-opacity duration-500 group-hover:opacity-80" />
      </div>
    </Link>
  );
};

export default FloatingActionDock;
