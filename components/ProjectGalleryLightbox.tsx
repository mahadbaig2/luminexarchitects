"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { MediaAsset } from "@/lib/types";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";
import { ArchitecturalImage } from "./ArchitecturalImage";

interface ProjectGalleryLightboxProps {
  items: MediaAsset[];
}

export function ProjectGalleryLightbox({ items }: ProjectGalleryLightboxProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const close = useCallback(() => {
    const idx = openIndex;
    setOpenIndex(null);
    if (idx !== null) {
      requestAnimationFrame(() => {
        triggerRefs.current[idx]?.focus();
      });
    }
  }, [openIndex]);

  const showPrev = useCallback(() => {
    setOpenIndex((prev) =>
      prev === null ? null : prev === 0 ? items.length - 1 : prev - 1
    );
  }, [items.length]);

  const showNext = useCallback(() => {
    setOpenIndex((prev) =>
      prev === null ? null : prev === items.length - 1 ? 0 : prev + 1
    );
  }, [items.length]);

  useEffect(() => {
    if (openIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrev();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        showNext();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [openIndex, close, showPrev, showNext]);

  const activeItem = openIndex !== null ? items[openIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        {items.map((item, idx) => {
          const isPortrait = item.height > item.width;
          return (
            <figure
              key={item.id}
              className={
                isPortrait ? "md:col-span-5" : "md:col-span-7"
              }
            >
              <button
                ref={(el) => {
                  triggerRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => setOpenIndex(idx)}
                aria-label={`Inspect image ${idx + 1} of ${items.length}: ${item.alt}`}
                className="group relative block w-full overflow-hidden rounded-[2px] bg-[#E5E0D5] text-left"
              >
                <div
                  className={
                    isPortrait ? "aspect-[3/4] w-full" : "aspect-[4/3] w-full"
                  }
                >
                  <ArchitecturalImage
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    focalPoint={item.focalPoint}
                    sizes="(max-width: 768px) 100vw, 55vw"
                    containerClassName="h-full w-full"
                    className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    badge={
                      item.isPrototype ? "Prototype visualization" : undefined
                    }
                  />
                </div>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-[2px] bg-charcoal/80 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#FAF8F3] opacity-90 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inspect</span>
                </span>
              </button>
              {item.caption ? (
                <figcaption className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {item.caption}
                </figcaption>
              ) : null}
            </figure>
          );
        })}
      </div>

      {/* Accessible Lightbox Dialog */}
      {openIndex !== null && activeItem ? (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Project media inspection"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            if (delta > 50) showPrev();
            if (delta < -50) showNext();
            touchStartX.current = null;
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-charcoal/95 p-4 text-[#FAF8F3] backdrop-blur-sm sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <span
              className="font-mono text-xs uppercase tracking-[0.14em] text-[#FAF8F3]/75"
              aria-live="polite"
            >
              {String(openIndex + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={close}
              aria-label="Close gallery"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#FAF8F3]/25 text-[#FAF8F3] transition-colors hover:bg-white/10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{
                  duration: MOTION_DURATION.micro,
                  ease: MOTION_EASE.enter,
                }}
                className="flex max-h-[72vh] w-full max-w-5xl items-center justify-center"
              >
                <ArchitecturalImage
                  src={activeItem.src}
                  alt={activeItem.alt}
                  width={activeItem.width}
                  height={activeItem.height}
                  sizes="90vw"
                  containerClassName="max-h-[72vh] w-auto rounded-[2px]"
                  className="max-h-[72vh] w-auto object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-[#FAF8F3]/15 pt-4 sm:flex-row sm:items-center">
            <p className="max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85">
              {activeItem.caption ?? activeItem.alt}
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="inline-flex h-11 items-center gap-1.5 rounded-[2px] border border-[#FAF8F3]/25 px-3.5 text-sm font-medium text-[#FAF8F3] transition-colors hover:bg-white/10"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="inline-flex h-11 items-center gap-1.5 rounded-[2px] border border-[#FAF8F3]/25 px-3.5 text-sm font-medium text-[#FAF8F3] transition-colors hover:bg-white/10"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
