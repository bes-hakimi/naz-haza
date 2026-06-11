"use client";

import Image from "next/image";
import { useTheme } from "next-themes";

export default function Logo() {
  const { resolvedTheme } = useTheme();

  const logo =
    resolvedTheme === "dark"
      ? "/images/logo/naz-haza-dark.png"
      : "/images/logo/naz-haza-light.png";

  return (
    <Image
      src={logo}
      alt="Naz Haza"
      width={80}
      height={48}
      priority
      className="w-8 md:w-16"
    />
  );
}