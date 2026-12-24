import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import type { ServiceOffering } from "@/lib/types";
import { getProjectBySlug } from "@/lib/projects";
import { ArchitecturalImage } from "./ArchitecturalImage";
import { ClosingInquiryPanel } from "./ClosingInquiryPanel";
import {
  ImageMaskReveal,
  StaggerGroup,
  StaggerItem,
} from "./MotionPrimitives";

interface ServiceDetailTemplateProps {
  service: ServiceOffering;
}

export function ServiceDetailTemplate({ service }: ServiceDetailTemplateProps) {
  const relatedProjects = service.relatedProjectSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <article className="bg-plaster pt-28 lg:pt-36">
        <header className="lx-container pb-12 lg:pb-16">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/services" className="hover:text-ink">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                {service.name}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="text-4xl font-medium tracking-[-0.03em] sm:text-5xl lg:text-6xl">
                {service.name}
              </h1>
              <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-ink-muted">
                {service.intro}
              </p>
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <Link
                href={`/get-a-quote?service=${encodeURIComponent(service.slug)}`}
                className="inline-flex items-center gap-2 rounded-[2px] bg-charcoal px-5 py-3 text-sm font-medium text-[#FAF8F3] transition-colors hover:bg-olive-strong"
              >
                <span>Inquire about {service.shortLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </header>

        {/* Opening Visual */}
        <div className="lx-container">
          <figure>
            <ImageMaskReveal className="aspect-[16/9] w-full rounded-[2px] bg-[#E5E0D5]">
              <ArchitecturalImage
                src={service.previewMedia.src}
                alt={service.previewMedia.alt}
                width={service.previewMedia.width}
                height={service.previewMedia.height}
                priority
                sizes="(max-width: 768px) 100vw, 92vw"
                containerClassName="h-full w-full"
                badge={
                  service.previewMedia.isPrototype
                    ? "Prototype visual"
                    : service.previewMedia.category
                }
              />
            </ImageMaskReveal>
            {service.previewMedia.caption ? (
              <figcaption className="mt-3 text-xs text-ink-muted sm:text-sm">
                {service.previewMedia.caption}
              </figcaption>
            ) : null}
          </figure>
        </div>

        {/* Scope & What It Achieves */}
        <section className="lx-container py-16 lg:py-24">
          <div className="grid grid-cols-1 gap-12 border-b lx-hairline pb-16 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                What This Achieves
              </p>
              <h2 className="text-2xl font-medium leading-[1.2] tracking-[-0.02em] sm:text-3xl">
                {service.whatItAchieves}
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                {service.scopeNote}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-[2px] border lx-hairline bg-paper p-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                  Focus Areas
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink">
                  {service.scopeItems.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span aria-hidden="true" className="text-olive">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[2px] border lx-hairline bg-paper p-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                  Inputs & Outputs
                </h3>
                <p className="mt-4 text-xs font-medium uppercase tracking-[0.1em] text-ink-muted">
                  What you share
                </p>
                <ul className="mt-2 space-y-2 text-sm text-ink">
                  {service.clientInputs.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
                <p className="mt-5 text-xs font-medium uppercase tracking-[0.1em] text-ink-muted">
                  What you review
                </p>
                <ul className="mt-2 space-y-2 text-sm text-ink">
                  {service.clientOutputs.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Compact Process */}
        <section className="lx-container pb-16 lg:pb-24">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            Studio Process
          </p>
          <h2 className="mt-2 text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
            How we work together
          </h2>

          <StaggerGroup className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {service.processOverview.map((step) => (
              <StaggerItem
                key={step.step}
                className="rounded-[2px] border lx-hairline bg-paper p-6 transition-colors duration-200 hover:border-ink/25"
              >
                <span className="font-mono text-xs text-ink-muted">
                  {step.step}
                </span>
                <h3 className="mt-3 text-xl font-medium tracking-[-0.015em]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        {/* Related Published Work */}
        {relatedProjects.length > 0 ? (
          <section className="border-t lx-hairline bg-paper py-16 lg:py-20">
            <div className="lx-container">
              <div className="mb-8 flex items-end justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                    Related Work
                  </p>
                  <h2 className="mt-2 text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
                    Selected Project
                  </h2>
                </div>
                <Link
                  href="/projects"
                  className="lx-link-underline text-sm font-medium text-ink"
                >
                  <span>All Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                {relatedProjects.map((proj) => (
                  <Link
                    key={proj.slug}
                    href={`/projects/${proj.slug}`}
                    className="group grid grid-cols-1 items-center gap-6 rounded-[2px] border lx-hairline bg-plaster p-5 md:col-span-12 md:grid-cols-12"
                  >
                    <div className="md:col-span-5">
                      <ArchitecturalImage
                        src={proj.hero.src}
                        alt={proj.hero.alt}
                        width={proj.hero.width}
                        height={proj.hero.height}
                        sizes="(max-width: 768px) 100vw, 40vw"
                        containerClassName="aspect-[16/10] w-full rounded-[2px]"
                        className="transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-7">
                      <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
                        {proj.type} · {proj.plotSize} · {proj.city}
                      </p>
                      <h3 className="text-2xl font-medium tracking-[-0.02em]">
                        {proj.title}
                      </h3>
                      <p className="max-w-[54ch] text-sm leading-relaxed text-ink-muted">
                        {proj.summary}
                      </p>
                      <span className="inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-ink">
                        <span>Read case study</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* Native accessible disclosures for FAQs */}
        {service.faqs.length > 0 ? (
          <section className="border-t lx-hairline bg-plaster py-16 lg:py-20">
            <div className="lx-container max-w-4xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                Common Questions
              </p>
              <div className="mt-6 divide-y lx-hairline border-y lx-hairline">
                {service.faqs.map((faq) => (
                  <details key={faq.question} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-medium text-ink sm:text-lg">
                      <span>{faq.question}</span>
                      <ChevronDown
                        className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-ink-muted sm:text-base">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </article>

      <ClosingInquiryPanel
        heading={`Ready to discuss ${service.shortLabel.toLowerCase()}?`}
        serviceSlug={service.slug}
      />
    </>
  );
}
