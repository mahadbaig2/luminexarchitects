import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  getAvailableServiceFilters,
  getPublishedProjects,
} from "@/lib/projects";
import { ProjectsCatalog } from "@/components/ProjectsCatalog";
import { ClosingInquiryPanel } from "@/components/ClosingInquiryPanel";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected residential architecture, interior design, and 3D visualization work by Luminex Architects.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const projects = getPublishedProjects();
  const availableFilters = getAvailableServiceFilters(projects);

  return (
    <>
      <section className="bg-plaster pb-16 pt-32 lg:pb-24 lg:pt-40">
        <div className="lx-container">
          <div className="mb-12 max-w-3xl lg:mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
              Portfolio
            </p>
            <h1 className="mt-3 text-4xl font-medium tracking-[-0.03em] sm:text-5xl lg:text-6xl">
              Projects
            </h1>
            <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-ink-muted sm:text-lg">
              Residential architecture, interior design, and visualization
              commissions. Each published case study documents the site
              constraints, client brief, and resulting spatial decisions.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="h-96 animate-pulse rounded-[2px] bg-[#E5E0D5]" />
            }
          >
            <ProjectsCatalog
              projects={projects}
              availableFilters={availableFilters}
            />
          </Suspense>

          <div className="mt-14 rounded-[2px] border lx-hairline bg-paper p-7 sm:p-10">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                  Expanding Archive
                </p>
                <h2 className="mt-2 text-xl font-medium tracking-[-0.015em] sm:text-2xl">
                  Additional interior and 3D visualization studies are in
                  curation.
                </h2>
                <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-ink-muted sm:text-base">
                  We publish full case studies only when project scope, location,
                  and cleared studio imagery are confirmed. Follow our recent
                  work on Instagram or request relevant examples during an
                  inquiry.
                </p>
              </div>
              <div className="flex md:col-span-4 md:justify-end">
                <Link
                  href="/contact"
                  className="lx-link-underline text-sm font-medium text-ink"
                >
                  <span>Request relevant examples</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ClosingInquiryPanel />
    </>
  );
}
