"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    let timeout: NodeJS.Timeout;

    const toggleVisibility = () => {
      clearTimeout(timeout);

      timeout = setTimeout(() => {
        setVisible(window.scrollY > 300);
      }, 50);
    };

    window.addEventListener("scroll", toggleVisibility);

    return () => {
      window.removeEventListener("scroll", toggleVisibility);
      clearTimeout(timeout);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!mounted || !visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className="
    fixed bottom-24 right-3 z-50
    flex items-center justify-center
    h-8 w-8
    md:bottom-6 md:right-6
    md:h-12 md:w-12
    rounded-full
    bg-primary-500 text-white
    shadow-lg
    transition-all duration-300
    hover:scale-110 hover:bg-primary-600
    active:scale-95
  "
    >
      <ArrowUp
        className="h-4 w-4 md:h-5 md:w-5"
        strokeWidth={2.5}
      />
    </button>
  );
}