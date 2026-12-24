import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_MEDIA } from "@/lib/portfolio-media";
import { SITE_CONFIG } from "@/lib/site-config";
import { ArchitecturalImage } from "@/components/ArchitecturalImage";
import { ClosingInquiryPanel } from "@/components/ClosingInquiryPanel";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Luminex Architects is an architecture, interior design, and 3D visualization practice based in Bahria Town, Islamabad, Pakistan.",
  alternates: { canonical: "/studio" },
};

export default function StudioPage() {
  return (
    <>
      <section className="bg-plaster pb-16 pt-32 lg:pb-24 lg:pt-40">
        <div className="lx-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                Practice — {SITE_CONFIG.location.full}
              </p>
              <h1 className="mt-3 text-4xl font-medium tracking-[-0.03em] sm:text-5xl lg:text-6xl">
                {SITE_CONFIG.name}
              </h1>
              <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-ink-muted">
                An architecture, interior design, and 3D visualization studio
                based in {SITE_CONFIG.location.full}. Our portfolio includes residential architecture, interior layouts and exterior visualization.
              </p>
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <Link
                href="/projects"
                className="lx-link-underline text-sm font-medium text-ink"
              >
                <span>Explore Selected Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-7">
              <ArchitecturalImage
                {...PORTFOLIO_MEDIA["interiors-11"]}
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                containerClassName="aspect-[16/10] w-full rounded-[2px]"
                badge="Interior design render"
              />
            </div>

            <div className="space-y-6 lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                Design Approach
              </p>
              <h2 className="text-2xl font-medium leading-[1.2] tracking-[-0.02em] sm:text-3xl">
                Plan, light, and material before ornament.
              </h2>
              <p className="text-base leading-relaxed text-ink-muted">
                On a compact plot, the position of the entrance and the way rooms connect can shape the whole plan. Inside, we consider furniture, storage, light and finishes together.
              </p>
              <p className="text-base leading-relaxed text-ink-muted">
                By keeping architecture, interiors, and 3D visualization in one
                practice, clients can test facade proportions, room layouts, and
                lighting conditions before construction begins.
              </p>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 border-t lx-hairline pt-12 md:grid-cols-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                Base
              </p>
              <p className="mt-2 text-lg font-medium">{SITE_CONFIG.location.full}</p>
              <p className="mt-1 text-sm text-ink-muted">
                Ask us about your project location and scope.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                Disciplines
              </p>
              <ul className="mt-2 space-y-1.5 text-base font-medium">
                {SITE_CONFIG.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                Recent Updates
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Ongoing studies and project previews are shared on Instagram and Facebook.
              </p>
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline-offset-4 hover:underline"
              >
                <span>{SITE_CONFIG.contact.instagramHandle}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-4 mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline-offset-4 hover:underline"
              >
                <span>Facebook</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <ClosingInquiryPanel />
    </>
  );
}
