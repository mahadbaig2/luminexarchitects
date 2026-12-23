import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/services";
import { ArchitecturalImage } from "@/components/ArchitecturalImage";
import { ClosingInquiryPanel } from "@/components/ClosingInquiryPanel";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Architecture, Interior Design, and 3D Visualization services by Luminex Architects in Bahria Town, Islamabad.",
  alternates: { canonical: "/services" },
};

export default function ServicesOverviewPage() {
  return (
    <>
      <section className="bg-plaster pb-16 pt-32 lg:pb-24 lg:pt-40">
        <div className="lx-container">
          <div className="mb-14 max-w-3xl lg:mb-20">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
              Capabilities
            </p>
            <h1 className="mt-3 text-4xl font-medium tracking-[-0.03em] sm:text-5xl lg:text-6xl">
              Services
            </h1>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-ink-muted sm:text-lg">
              Luminex Architects works across three connected disciplines—from
              initial plot planning and architectural massing to interior
              joinery and photorealistic 3D visualization.
            </p>
          </div>

          <div className="space-y-14 lg:space-y-20">
            {SERVICES.map((service, index) => (
              <article
                key={service.slug}
                className="grid grid-cols-1 items-center gap-8 border-t lx-hairline pt-12 md:grid-cols-12 lg:gap-12"
              >
                <div className="md:col-span-5">
                  <Link
                    href={`/services/${service.slug}`}
                    className="group block overflow-hidden rounded-[2px] bg-[#E5E0D5]"
                  >
                    <ArchitecturalImage
                      src={service.previewMedia.src}
                      alt={service.previewMedia.alt}
                      width={service.previewMedia.width}
                      height={service.previewMedia.height}
                      sizes="(max-width: 768px) 100vw, 42vw"
                      containerClassName="aspect-[4/3] w-full"
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                      badge={
                        service.previewMedia.isPrototype
                          ? "Prototype visual"
                          : undefined
                      }
                    />
                  </Link>
                </div>

                <div className="space-y-4 md:col-span-7">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    0{index + 1} / {service.shortLabel}
                  </span>
                  <h2 className="text-3xl font-medium tracking-[-0.02em]">
                    <Link
                      href={`/services/${service.slug}`}
                      className="hover:underline underline-offset-4"
                    >
                      {service.name}
                    </Link>
                  </h2>
                  <p className="max-w-[56ch] text-base leading-relaxed text-ink-muted">
                    {service.intro}
                  </p>
                  <p className="max-w-[56ch] text-sm leading-relaxed text-ink">
                    <strong className="font-medium">What it achieves: </strong>
                    {service.whatItAchieves}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="lx-link-underline text-sm font-medium text-ink"
                    >
                      <span>Explore {service.name}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingInquiryPanel />
    </>
  );
}
