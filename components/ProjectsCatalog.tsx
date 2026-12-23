"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import type { Project, ServiceCategory } from "@/lib/types";
import { ArchitecturalImage } from "./ArchitecturalImage";

interface ProjectsCatalogProps {
  projects: Project[];
  availableFilters: ServiceCategory[];
}

export function ProjectsCatalog({
  projects,
  availableFilters,
}: ProjectsCatalogProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlFilter = searchParams.get("service") ?? "All";

  const showFilters = availableFilters.length >= 2;
  const activeFilter = urlFilter;

  const filteredProjects =
    !showFilters || activeFilter === "All"
      ? projects
      : projects.filter((p) =>
          p.services.some(
            (s) => s.toLowerCase() === activeFilter.toLowerCase()
          )
        );

  const handleFilterChange = (filter: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (filter === "All") {
      params.delete("service");
    } else {
      params.set("service", filter);
    }
    const query = params.toString();
    router.push(query ? `/projects?${query}` : "/projects", { scroll: false });
  };

  return (
    <div>
      {showFilters ? (
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b lx-hairline pb-5">
          <div
            role="group"
            aria-label="Filter projects by service"
            className="flex flex-wrap gap-2"
          >
            {["All", ...availableFilters].map((filter) => {
              const isSelected =
                activeFilter.toLowerCase() === filter.toLowerCase();
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleFilterChange(filter)}
                  className={`rounded-[2px] border px-4 py-2 text-sm font-medium transition-colors ${
                    isSelected
                      ? "border-charcoal bg-charcoal text-[#FAF8F3]"
                      : "lx-hairline bg-transparent text-ink hover:bg-paper"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted" aria-live="polite">
            {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
          </p>
        </div>
      ) : null}

      {filteredProjects.length === 0 ? (
        <div className="rounded-[2px] border lx-hairline bg-paper p-10 text-center">
          <p className="text-lg font-medium">No published projects match this filter yet.</p>
          <button
            type="button"
            onClick={() => handleFilterChange("All")}
            className="mt-4 inline-flex items-center rounded-[2px] bg-charcoal px-4 py-2 text-sm font-medium text-[#FAF8F3]"
          >
            Show all projects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {filteredProjects.map((project, index) => {
            const isLead = index === 0;
            return (
              <article
                key={project.slug}
                className={isLead ? "md:col-span-12" : "md:col-span-6"}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block focus-visible:outline-2"
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-[2px] bg-[#E5E0D5] ${
                      isLead ? "aspect-[16/9]" : "aspect-[4/3]"
                    }`}
                  >
                    <ArchitecturalImage
                      src={project.hero.src}
                      alt={project.hero.alt}
                      width={project.hero.width}
                      height={project.hero.height}
                      focalPoint={project.hero.focalPoint}
                      priority={isLead}
                      sizes={
                        isLead
                          ? "(max-width: 768px) 100vw, 90vw"
                          : "(max-width: 768px) 100vw, 45vw"
                      }
                      containerClassName="h-full w-full"
                      className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      badge={
                        project.hero.isPrototype
                          ? "Prototype visualization"
                          : undefined
                      }
                    />
                  </div>

                  <div className="mt-5 flex flex-col justify-between gap-4 border-b lx-hairline pb-7 sm:flex-row sm:items-end">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
                        <span>{project.services.join(" · ")}</span>
                        {project.plotSize ? (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{project.plotSize}</span>
                          </>
                        ) : null}
                        <span aria-hidden="true">·</span>
                        <span>{project.city}</span>
                      </div>
                      <h2 className="mt-2 text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
                        {project.title}
                      </h2>
                      <p className="mt-1 text-sm text-ink-muted">
                        {project.location}
                      </p>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-ink">
                      <span className="underline-offset-4 group-hover:underline">
                        View Case Study
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
