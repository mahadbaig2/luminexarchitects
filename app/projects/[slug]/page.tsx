import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import {
  getProjectBySlug,
  getPublishedProjects,
  getRelatedProjects,
} from "@/lib/projects";
import { ArchitecturalImage } from "@/components/ArchitecturalImage";
import { ProjectGalleryLightbox } from "@/components/ProjectGalleryLightbox";
import { ClosingInquiryPanel } from "@/components/ClosingInquiryPanel";
import {
  ImageMaskReveal,
  ParallaxMediaFrame,
  RevealBlock,
} from "@/components/MotionPrimitives";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getPublishedProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.seo?.title ?? `${project.title}${project.city ? `, ${project.city}` : ""}`,
    description: project.seo?.description ?? project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.seo?.title ?? `${project.title}${project.city ? `, ${project.city}` : ""}`,
      description: project.seo?.description ?? project.summary,
      images: [
        {
          url: project.seo?.ogImage ?? project.hero.src,
          width: project.hero.width,
          height: project.hero.height,
          alt: project.hero.alt,
        },
      ],
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = getRelatedProjects(project.slug);
  const primaryServiceSlug =
    project.services[0]?.toLowerCase().replace(/\s+/g, "-") || "architecture";

  const facts: { label: string; value: string }[] = [
    ...(project.location ? [{ label: "Location", value: project.location }] : []),
    { label: "Type", value: project.type },
    { label: "Media", value: "Architectural renders" },
    { label: "Services", value: project.services.join(", ") },
  ];
  if (project.plotSize) facts.push({ label: "Plot size", value: project.plotSize });
  if (project.style) facts.push({ label: "Style", value: project.style });
  if (project.coveredArea)
    facts.push({ label: "Covered area", value: project.coveredArea });
  if (project.year) facts.push({ label: "Year", value: project.year });
  if (project.status) facts.push({ label: "Status", value: project.status });

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_CONFIG.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: `${SITE_CONFIG.siteUrl}/projects`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${SITE_CONFIG.siteUrl}/projects/${project.slug}`,
      },
    ],
  };

  return (
    <>
      <article className="bg-plaster pt-28 lg:pt-36">
        {/* Breadcrumb & Header */}
        <header className="lx-container pb-10 lg:pb-14">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/projects" className="hover:text-ink">
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                {project.title}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="text-4xl font-medium tracking-[-0.03em] sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>
              <p className="mt-3 text-base text-ink-muted sm:text-lg">
                {project.location ?? project.services.join(", ")}
              </p>
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <Link
                href={`/get-a-quote?service=${encodeURIComponent(
                  primaryServiceSlug
                )}&project=${encodeURIComponent(project.slug)}`}
                className="inline-flex items-center gap-2 rounded-[2px] bg-charcoal px-5 py-3 text-sm font-medium text-[#FAF8F3] transition-colors hover:bg-olive-strong"
              >
                <span>Discuss a Similar Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </header>

        {/* Hero Media */}
        <div className="lx-container">
          <figure>
            <ParallaxMediaFrame className="aspect-[16/10] w-full rounded-[2px] bg-[#E5E0D5] lg:aspect-[16/9]">
              <ArchitecturalImage
                src={project.hero.src}
                alt={project.hero.alt}
                width={project.hero.width}
                height={project.hero.height}
                focalPoint={project.hero.focalPoint}
                priority
                sizes="(max-width: 768px) 100vw, 92vw"
                containerClassName="h-full w-full"
                badge="Architectural render"
              />
            </ParallaxMediaFrame>
            {project.hero.caption ? (
              <figcaption className="mt-3 text-xs text-ink-muted sm:text-sm">
                {project.hero.caption}
              </figcaption>
            ) : null}
          </figure>
        </div>

        {/* Overview: Project Facts + Brief & Response */}
        <section
          aria-labelledby="overview-heading"
          className="lx-container py-16 lg:py-24"
        >
          <div className="grid grid-cols-1 gap-12 border-b lx-hairline pb-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="overview-heading"
                className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted"
              >
                Project Facts
              </h2>
              <dl className="mt-5 divide-y lx-hairline border-y lx-hairline">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between sm:gap-4"
                  >
                    <dt className="text-xs uppercase tracking-[0.1em] text-ink-muted">
                      {fact.label}
                    </dt>
                    <dd className="text-sm font-medium text-ink sm:text-right">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {project.sourceUrl ? (
                <p className="mt-5 text-xs text-ink-muted">
                  Public reference:{" "}
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-ink"
                  >
                    Instagram project reel
                  </a>
                </p>
              ) : null}
            </div>

            <div className="space-y-8 lg:col-span-8 lg:pl-8">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                  Project Overview
                </h3>
                <p className="mt-3 max-w-[64ch] text-lg leading-relaxed text-ink">
                  {project.overview.brief}
                </p>
              </div>

              {project.overview.constraint ? (
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                    Site & Spatial Constraint
                  </h3>
                  <p className="mt-3 max-w-[64ch] text-base leading-relaxed text-ink-muted">
                    {project.overview.constraint}
                  </p>
                </div>
              ) : null}

              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                  Design Details
                </h3>
                <p className="mt-3 max-w-[64ch] text-base leading-relaxed text-ink-muted">
                  {project.overview.response}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Story Sections */}
        {project.storySections.length > 0 ? (
          <section aria-label="Design narrative" className="lx-container pb-16 lg:pb-24">
            <div className="space-y-16 lg:space-y-24">
              {project.storySections.map((section, idx) => (
                <div
                  key={section.id}
                  className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
                >
                  <RevealBlock
                    className={`space-y-4 lg:col-span-5 ${
                      idx % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                      {section.eyebrow}
                    </p>
                    <h2 className="text-2xl font-medium leading-[1.18] tracking-[-0.02em] sm:text-3xl">
                      {section.heading}
                    </h2>
                    <p className="max-w-[54ch] text-base leading-relaxed text-ink-muted">
                      {section.body}
                    </p>
                  </RevealBlock>

                  {section.media ? (
                    <div
                      className={`lg:col-span-7 ${
                        idx % 2 === 1 ? "lg:order-1" : ""
                      }`}
                    >
                      <figure>
                        <ImageMaskReveal className="rounded-[2px]">
                          <ArchitecturalImage
                            src={section.media.src}
                            alt={section.media.alt}
                            width={section.media.width}
                            height={section.media.height}
                            sizes="(max-width: 1024px) 100vw, 55vw"
                            containerClassName="aspect-[4/3] w-full rounded-[2px]"
                            badge={
                              section.media.isPrototype
                                ? "Prototype visualization"
                                : undefined
                            }
                          />
                        </ImageMaskReveal>
                        {section.media.caption ? (
                          <figcaption className="mt-3 text-xs text-ink-muted">
                            {section.media.caption}
                          </figcaption>
                        ) : null}
                      </figure>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* Gallery */}
        {project.gallery.length > 0 ? (
          <section
            aria-labelledby="gallery-heading"
            className="border-t lx-hairline bg-paper py-16 lg:py-24"
          >
            <div className="lx-container">
              <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                    Gallery
                  </p>
                  <h2
                    id="gallery-heading"
                    className="mt-2 text-2xl font-medium tracking-[-0.02em] sm:text-3xl"
                  >
                    Visual Studies
                  </h2>
                </div>
                <p className="text-xs text-ink-muted">
                  Select any frame to inspect at larger scale.
                </p>
              </div>
              <ProjectGalleryLightbox items={project.gallery} />
            </div>
          </section>
        ) : null}

        {/* Related / Navigation */}
        <section className="border-t lx-hairline bg-plaster py-14">
          <div className="lx-container flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            {related.length > 0 ? (
              <Link
                href={`/projects/${related[0].slug}`}
                className="group inline-flex items-center gap-3 text-base font-medium text-ink"
              >
                <span>Next Project: {related[0].title}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ) : (
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>All Projects</span>
              </Link>
            )}

            <div className="flex flex-wrap items-center gap-6">
              {project.serviceLinks.map((sl) => (
                <Link
                  key={sl.href}
                  href={sl.href}
                  className="lx-link-underline text-sm font-medium text-ink-muted hover:text-ink"
                >
                  <span>{sl.label} Service</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>

      <ClosingInquiryPanel
        heading="Planning a residence on a similar plot?"
        description={`Share your plot dimensions and goals, and we’ll discuss how ${project.services[0]?.toLowerCase() ?? "architecture"} can shape your project.`}
        serviceSlug={primaryServiceSlug}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd),
        }}
      />
    </>
  );
}
