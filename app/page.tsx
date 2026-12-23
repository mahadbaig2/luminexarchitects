import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { getFeaturedProject, getPublishedProjects } from "@/lib/projects";
import { SERVICES } from "@/lib/services";
import { ArchitecturalImage } from "@/components/ArchitecturalImage";
import { HeroToWorkTransition } from "@/components/HeroToWorkTransition";
import { SelectedWorkSection } from "@/components/SelectedWorkSection";
import { ServicesPreviewSection } from "@/components/ServicesPreviewSection";
import { ClosingInquiryPanel } from "@/components/ClosingInquiryPanel";
import { ImageMaskReveal, RevealBlock } from "@/components/MotionPrimitives";

export default function HomePage() {
  const publishedProjects = getPublishedProjects();
  const featuredProject = getFeaturedProject();

  return (
    <>
      {/* A. Opening image and headline */}
      <section
        aria-label="Introduction"
        className="relative flex min-h-[600px] h-[94svh] lg:h-[100svh] w-full flex-col justify-end overflow-hidden bg-charcoal text-[#FAF8F3]"
      >
        {/* Desktop wide hero image */}
        <div className="lx-hero-media pointer-events-none absolute inset-0 hidden md:block">
          <ArchitecturalImage
            src={featuredProject?.hero.src ?? "/images/hero-3-marla-wide.jpg"}
            alt={
              featuredProject?.hero.alt ??
              "Contemporary 3-marla residence visualization by Luminex Architects"
            }
            width={1600}
            height={900}
            priority
            sizes="100vw"
            focalPoint={featuredProject?.hero.focalPoint ?? "55% 45%"}
            containerClassName="h-full w-full"
          />
        </div>

        {/* Mobile portrait hero image */}
        <div className="lx-hero-media pointer-events-none absolute inset-0 block md:hidden">
          <ArchitecturalImage
            src={
              featuredProject?.hero.mobileSrc ??
              "/images/hero-3-marla-portrait.jpg"
            }
            alt={
              featuredProject?.hero.alt ??
              "Contemporary 3-marla residence visualization by Luminex Architects"
            }
            width={1200}
            height={1600}
            priority
            sizes="100vw"
            focalPoint={featuredProject?.hero.mobileFocalPoint ?? "50% 40%"}
            containerClassName="h-full w-full"
          />
        </div>

        {/* Local contrast scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/88 via-charcoal/35 to-charcoal/25"
        />

        <div className="lx-container relative z-10 pb-10 pt-28 sm:pb-14 lg:pb-16">
          <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-8 lg:grid-cols-12">
            <div className="md:col-span-6 lg:col-span-9">
              {featuredProject ? (
                <p className="lx-hero-sub mb-4 font-mono text-xs uppercase tracking-[0.16em] text-gold-light">
                  {SITE_CONFIG.motto} — {featuredProject.title},{" "}
                  {featuredProject.city} ({featuredProject.plotSize})
                </p>
              ) : null}

              <h1 className="text-[clamp(2.65rem,7.5vw,7.5rem)] font-medium leading-[0.98] tracking-[-0.03em] text-[#FAF8F3]">
                <span className="block overflow-hidden pb-1">
                  <span className="lx-hero-line">Architecture for</span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span className="lx-hero-line lx-hero-line-delay">
                    everyday life.
                  </span>
                </span>
              </h1>

              <div className="lx-hero-sub mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
                <p className="max-w-[48ch] text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
                  {SITE_CONFIG.tagline} — {SITE_CONFIG.location.full}.
                </p>
                <div className="flex flex-wrap items-center gap-5">
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 rounded-[2px] bg-gold px-5 py-2.5 text-sm font-medium text-charcoal transition-colors hover:bg-gold-light active:scale-[0.98]"
                  >
                    <span>Explore Projects</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {featuredProject ? (
                    <Link
                      href={`/projects/${featuredProject.slug}`}
                      className="lx-link-underline text-sm font-medium text-[#FAF8F3]"
                    >
                      <span>View 3-Marla Case Study</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="hidden justify-end md:col-span-2 md:flex lg:col-span-3">
              <a
                href="#opening-transition"
                aria-label="Scroll to studio approach and selected work"
                className="lx-hero-sub inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF8F3]/35 text-[#FAF8F3] transition-colors hover:bg-[#FAF8F3]/15"
              >
                <ArrowDown className="lx-scroll-cue-icon h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Sentinel observed by SiteHeader to switch from overlay to opaque */}
        <div
          id="hero-header-sentinel"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-px w-full"
        />
      </section>

      {/* B. Opening-to-portfolio ZHA-inspired scroll transition */}
      <HeroToWorkTransition />

      {/* C. Selected work */}
      <SelectedWorkSection projects={publishedProjects} />

      {/* D. Studio introduction */}
      <section
        aria-labelledby="studio-intro-heading"
        className="border-t lx-hairline bg-plaster lx-section-space"
      >
        <div className="lx-container">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-8 lg:grid-cols-12 lg:gap-14">
            <div className="md:col-span-4 lg:col-span-6">
              <ImageMaskReveal className="rounded-[2px]">
                <ArchitecturalImage
                  src="/images/service-architecture.jpg"
                  alt="Warm textured plaster, dark anodized aluminum frame, and oak timber threshold detail."
                  width={1600}
                  height={1200}
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  containerClassName="aspect-[4/3] w-full rounded-[2px]"
                  badge="Prototype material detail"
                />
              </ImageMaskReveal>
            </div>

            <RevealBlock className="space-y-6 md:col-span-4 lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                The Studio
              </p>
              <h2
                id="studio-intro-heading"
                className="text-3xl font-medium leading-[1.14] tracking-[-0.025em] sm:text-4xl"
              >
                Based in Bahria Town, Islamabad. Built around clarity of plan
                and material.
              </h2>
              <p className="max-w-[58ch] text-base leading-relaxed text-ink-muted sm:text-lg">
                Luminex Architects brings architecture, interior design, and 3D
                visualization together under one roof. From compact 3-marla
                urban plots to complete residential interiors, we focus on
                proportion, daylight, natural circulation, and clear pre-build
                visualization so clients know exactly what they are building.
              </p>
              <div className="pt-1">
                <Link
                  href="/studio"
                  className="lx-link-underline text-sm font-medium text-ink"
                >
                  <span>About Luminex Architects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* E. Services */}
      <ServicesPreviewSection services={SERVICES} />

      {/* F. Closing inquiry panel */}
      <ClosingInquiryPanel />
    </>
  );
}
