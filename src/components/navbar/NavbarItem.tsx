"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  href: string;
  label: string;
};

const NavbarItem = ({ href, label }: Props) => {
  const pathname = usePathname();

  const normalizedPath =
    pathname.replace(/^\/(fa|en)/, "") || "/";

  const isActive =
    href === "/"
      ? normalizedPath === "/"
      : normalizedPath.startsWith(href);

  return (
    <Link
      href={href}
      className={`
        group relative overflow-hidden
        px-5 py-2.5 rounded-lg
        text-sm font-semibold
        transition-all duration-300

        ${
          isActive
            ? `
              text-white
              bg-primary-500
              shadow-lg shadow-primary-500/20
              scale-[1.02]
            `
            : `
              text-gray-600 dark:text-gray-300
              hover:text-primary-600
              hover:bg-primary-50
              hover:rounded-lg
            `
        }
      `}
    >
      {/* Hover Glow */}
      {!isActive && (
        <span
          className="
            absolute inset-0
            opacity-0 group-hover:opacity-100
            transition-opacity duration-300
            bg-linear-to-r from-primary-50 to-primary-100 rounded-lg
          "
        />
      )}

      {/* Text */}
      <span className="relative z-10">
        {label}
      </span>

      {/* Active Indicator */}
      {isActive && (
        <span
          className="
            absolute bottom-1 left-1/2
            -translate-x-1/2
            w-8 h-1
            rounded-full
            bg-white/80
          "
        />
      )}
    </Link>
  );
};

export default NavbarItem;