"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { ArchitecturalImage } from "./ArchitecturalImage";

export function HeroToWorkTransition() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Bounded 4-6% vertical drift inside clipped frame
  const mediaY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const textY = useTransform(scrollYProgress, [0.15, 0.75], [24, -12]);

  return (
    <section
      id="opening-transition"
      aria-label="Studio approach"
      ref={containerRef}
      className="relative bg-plaster text-ink lg:h-[142vh]"
    >
      <div className="lx-container py-16 md:py-24 lg:sticky lg:top-[72px] lg:flex lg:h-[calc(100vh-72px)] lg:items-center lg:py-0">
        <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-8 lg:grid-cols-12 lg:gap-12">
          <div className="md:col-span-4 lg:col-span-5">
            <motion.div
              style={prefersReduced ? undefined : { y: textY }}
              className="space-y-6"
            >
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                01 / Spatial Clarity
              </p>
              <h2 className="text-3xl font-medium leading-[1.12] tracking-[-0.025em] sm:text-4xl lg:text-5xl">
                Designed around the way you live.
              </h2>
              <p className="max-w-[48ch] text-base leading-relaxed text-ink-muted sm:text-lg">
                Every commission begins with the realities of the site—plot
                dimensions, daylight, privacy, and how rooms connect in daily
                use—before shaping quiet, enduring elevations.
              </p>
              <div className="pt-1">
                <Link
                  href="/projects"
                  className="lx-link-underline text-sm font-medium text-ink"
                >
                  <span>See selected work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="md:col-span-4 lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#E5E0D5]">
              <motion.div
                style={prefersReduced ? undefined : { y: mediaY }}
                className="h-[108%] w-full -translate-y-[4%]"
              >
                <ArchitecturalImage
                  src="/images/project-3-marla-interior.jpg"
                  alt="Double-height living and staircase volume with warm plaster walls and natural clerestory daylight."
                  width={1600}
                  height={1200}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  containerClassName="h-full w-full"
                  badge="Prototype interior study"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
