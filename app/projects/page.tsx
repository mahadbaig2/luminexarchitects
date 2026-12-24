import { Suspense } from "react";
import type { Metadata } from "next";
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
              Explore residential elevations, interior design studies and exterior visualization. Open a project to see its design details and available views.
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

        </div>
      </section>

      <ClosingInquiryPanel />
    </>
  );
}
