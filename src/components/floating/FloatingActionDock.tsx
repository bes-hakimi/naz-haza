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
        "group hidden md:flex md:absolute right-4 top-1/2 z-120 -translate-y-1/2 items-center",
        className
      )}
    >
      <div className="relative">
        <div
          className={clsx(
            "relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-linear-to-br text-white shadow-[0_20px_60px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-500 group-hover:h-18 group-hover:w-20",
            accentClassName
          )}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.35),transparent_45%)]" />
          <div className="relative z-10 transition-transform duration-500 group-hover:scale-110">
            {icon}
          </div>
        </div>

        <div className="absolute -right-1 -top-1 flex h-7 min-w-7 items-center justify-center rounded-full border-2 border-white bg-gray-950 px-2 text-xs font-bold text-white shadow-lg">
          {count}
        </div>

        <div className="absolute inset-0 -z-10 rounded-xl bg-black/20 blur-2xl transition-opacity duration-500 group-hover:opacity-80" />
      </div>
    </Link>
  );
};

export default FloatingActionDock;
