"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";
import { MOTION_DURATION, MOTION_EASE, VIEWPORT_ONCE } from "@/lib/motion";
import { ArchitecturalImage } from "./ArchitecturalImage";

interface SelectedWorkSectionProps {
  projects: Project[];
}

export function SelectedWorkSection({ projects }: SelectedWorkSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  if (projects.length === 0) return null;

  const activeProject = projects[activeIndex] ?? projects[0];
  const hasMultiple = projects.length > 1;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      aria-labelledby="selected-work-heading"
      className="border-t lx-hairline bg-paper lx-section-space"
    >
      <div className="lx-container">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:mb-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
              Selected Work
            </p>
            <h2
              id="selected-work-heading"
              className="mt-2 text-3xl font-medium tracking-[-0.025em] sm:text-4xl lg:text-5xl"
            >
              Featured Residence
            </h2>
          </div>

          {hasMultiple ? (
            <div className="flex items-center gap-4">
              <span
                className="font-mono text-xs tracking-[0.12em] text-ink-muted"
                aria-live="polite"
              >
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous featured project"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border lx-hairline text-ink transition-colors hover:bg-charcoal hover:text-[#FAF8F3]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next featured project"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border lx-hairline text-ink transition-colors hover:bg-charcoal hover:text-[#FAF8F3]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : null}
        </div>

        <motion.article
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{
            duration: MOTION_DURATION.editorial,
            ease: MOTION_EASE.enter,
          }}
          className="group"
        >
          <Link
            href={`/projects/${activeProject.slug}`}
            className="block focus-visible:outline-2"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#E5E0D5] lg:aspect-[16/9]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.slug}
                  initial={prefersReduced ? false : { opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0.4 }}
                  transition={{
                    duration: MOTION_DURATION.component,
                    ease: MOTION_EASE.enter,
                  }}
                  className="h-full w-full"
                >
                  <ArchitecturalImage
                    src={activeProject.hero.src}
                    alt={activeProject.hero.alt}
                    width={activeProject.hero.width}
                    height={activeProject.hero.height}
                    focalPoint={activeProject.hero.focalPoint}
                    sizes="(max-width: 768px) 100vw, 90vw"
                    containerClassName="h-full w-full"
                    className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    badge={
                      activeProject.hero.isPrototype
                        ? "Prototype visualization"
                        : undefined
                    }
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 border-b lx-hairline pb-8 md:grid-cols-8 lg:grid-cols-12">
              <div className="md:col-span-5 lg:col-span-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
                  <span>{activeProject.type}</span>
                  {activeProject.plotSize ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{activeProject.plotSize}</span>
                    </>
                  ) : null}
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.city}</span>
                </div>
                <h3 className="mt-2.5 text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  {activeProject.location}
                </p>
              </div>

              <div className="flex flex-col justify-between gap-4 md:col-span-3 lg:col-span-6 lg:items-end">
                <p className="max-w-[52ch] text-base leading-relaxed text-ink-muted lg:text-right">
                  {activeProject.summary}
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                  <span className="underline-offset-4 group-hover:underline">
                    Read case study
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </div>
          </Link>
        </motion.article>

        <div className="mt-8 flex justify-start">
          <Link
            href="/projects"
            className="lx-link-underline text-sm font-medium text-ink"
          >
            <span>View All Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
