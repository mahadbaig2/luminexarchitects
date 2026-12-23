"use client";

import { ArrowUp } from "lucide-react";

export function BackToTopButton() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="inline-flex items-center gap-1.5 rounded-[2px] py-1.5 text-[#FAF8F3]/75 transition-colors hover:text-[#FAF8F3]"
    >
      <span>Back to top</span>
      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
}
