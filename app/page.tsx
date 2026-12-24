import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_MEDIA } from "@/lib/portfolio-media";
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
        className="relative flex w-full flex-col md:min-h-[600px] md:h-[94svh] md:justify-end lg:h-[100svh] overflow-hidden bg-charcoal text-[#FAF8F3]"
      >
        {featuredProject && (
          <div className="order-2 md:order-none md:absolute md:inset-y-0 md:right-0 md:w-[65%]">
            <ArchitecturalImage
              {...featuredProject.hero}
              priority
              sizes="(max-width: 767px) 100vw, 65vw"
              containerClassName="aspect-square w-full md:h-full"
              fitClassName="object-contain md:object-cover"
            />
          </div>
        )}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-charcoal via-charcoal/80 via-40% to-transparent md:block" />

        <div className="lx-container relative z-10 pb-6 pt-24 md:pb-14 lg:pb-16">
          <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-8 lg:grid-cols-12">
            <div className="md:col-span-6 lg:col-span-9">
              {featuredProject ? (
                <p className="lx-hero-sub mb-4 font-mono text-xs uppercase tracking-[0.16em] text-gold-light">
                  {SITE_CONFIG.name} · Islamabad
                </p>
              ) : null}

              <h1 className="text-[clamp(2.25rem,7vw,7.5rem)] font-medium leading-[0.98] tracking-[-0.03em] text-[#FAF8F3]">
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
                  Architecture, interiors and 3D visualization, with site supervision and construction services by agreement.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 rounded-[2px] bg-gold px-5 py-2.5 text-sm font-medium text-charcoal transition-colors hover:bg-gold-light active:scale-[0.98]"
                  >
                    <span>View Projects</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link href={SITE_CONFIG.cta.href} className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-white/50 px-5 text-sm font-medium text-white transition-colors hover:bg-white/10">
                    Get a Quote
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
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
      <SelectedWorkSection projects={publishedProjects.filter((project) => project.featured)} />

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
                  {...PORTFOLIO_MEDIA["interiors-08"]}
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  containerClassName="aspect-[4/3] w-full rounded-[2px]"
                  badge="Interior design render"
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
                A design studio based in Bahria Town, Islamabad.
              </h2>
              <p className="max-w-[58ch] text-base leading-relaxed text-ink-muted sm:text-lg">
                We look at how rooms connect, where light enters and what the site allows. Drawings and 3D views help clients review the design and make decisions before work begins.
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

      <section aria-labelledby="process-heading" className="border-t lx-hairline bg-plaster lx-section-space">
        <div className="lx-container">
          <RevealBlock>
            <h2 id="process-heading" className="text-3xl font-medium tracking-tight sm:text-4xl">How we work</h2>
            <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Review the brief", "Tell us about the site, how you’ll use the space, and what you need from the studio."],
                ["Agree the scope", "We set out the work, deliverables and exclusions in a proposal."],
                ["Develop the design", "Review layouts, finishes and views at the stages included in your appointment."],
                ["Prepare the next stage", "Confirm the drawings, site visits or construction responsibilities agreed for the project."],
              ].map(([title, description], index) => (
                <li key={title} className="border-t lx-hairline pt-5">
                  <span className="font-mono text-xs text-ink-muted">0{index + 1}</span>
                  <h3 className="mt-2 text-lg font-medium">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{description}</p>
                </li>
              ))}
            </ol>
          </RevealBlock>
        </div>
      </section>

      {/* F. Closing inquiry panel */}
      <ClosingInquiryPanel />
    </>
  );
}
