"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { ServiceOffering } from "@/lib/types";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";
import { ArchitecturalImage } from "./ArchitecturalImage";

interface ServicesPreviewSectionProps {
  services: ServiceOffering[];
}

export function ServicesPreviewSection({
  services,
}: ServicesPreviewSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeService = services[activeIndex] ?? services[0];

  return (
    <section
      aria-labelledby="services-preview-heading"
      className="border-t lx-hairline bg-paper lx-section-space"
    >
      <div className="lx-container">
        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-8 lg:grid-cols-12">
          <div className="md:col-span-5 lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
              Capabilities
            </p>
            <h2
              id="services-preview-heading"
              className="mt-2 text-3xl font-medium tracking-[-0.025em] sm:text-4xl lg:text-5xl"
            >
              Three disciplines, one studio view.
            </h2>
          </div>
          <div className="flex items-end md:col-span-3 lg:col-span-6 lg:justify-end">
            <Link
              href="/services"
              className="lx-link-underline text-sm font-medium text-ink"
            >
              <span>Explore all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Desktop live preview frame */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#E5E0D5]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.slug}
                    initial={prefersReduced ? false : { opacity: 0.25, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0.25 }}
                    transition={{
                      duration: MOTION_DURATION.component,
                      ease: MOTION_EASE.enter,
                    }}
                    className="h-full w-full"
                  >
                    <ArchitecturalImage
                      src={activeService.previewMedia.src}
                      alt={activeService.previewMedia.alt}
                      width={activeService.previewMedia.width}
                      height={activeService.previewMedia.height}
                      sizes="40vw"
                      containerClassName="h-full w-full"
                      badge={
                        activeService.previewMedia.isPrototype
                          ? "Prototype visual"
                          : undefined
                      }
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <p className="mt-3 text-xs text-ink-muted">
                {activeService.previewMedia.caption}
              </p>
            </div>
          </div>

          {/* Interactive service entries */}
          <div className="divide-y lx-hairline border-y lx-hairline lg:col-span-7">
            {services.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  className="group relative block py-7 pl-4 transition-colors duration-150 hover:bg-plaster/60 focus-visible:bg-plaster/60 sm:py-9 sm:pl-6"
                >
                  {isActive ? (
                    <motion.span
                      layoutId="active-service-rule"
                      aria-hidden="true"
                      transition={{
                        duration: MOTION_DURATION.micro,
                        ease: MOTION_EASE.enter,
                      }}
                      className="absolute bottom-6 left-0 top-6 w-[2px] bg-olive"
                    />
                  ) : null}
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                        0{index + 1}
                      </span>
                      <h3 className="text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
                        {service.name}
                      </h3>
                      <p className="max-w-[54ch] text-base leading-relaxed text-ink-muted">
                        {service.oneLiner}
                      </p>
                    </div>
                    <ArrowRight
                      className="mt-6 h-5 w-5 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
