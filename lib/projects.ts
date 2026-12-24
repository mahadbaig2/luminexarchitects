import type { Project, ServiceCategory } from "./types";
import { PORTFOLIO_MEDIA } from "./portfolio-media";

export const PROJECTS: Project[] = [
  {
    slug: "3-marla-residence-gujranwala",
    title: "3-Marla Residence",
    summary: "A modern home planned for a compact plot in Gujranwala.",
    location: "Village Jalhan, Hafizabad Road, Gujranwala",
    city: "Gujranwala",
    plotSize: "3 marla",
    services: ["Architecture"],
    type: "Residential",
    publicationState: "published",
    featured: true,
    sortOrder: 1,
    hero: PORTFOLIO_MEDIA["3-marla-front"],
    gallery: [],
    overview: {
      brief: "A modern home planned for a compact plot in Gujranwala.",
      response: "The street elevation pairs a recessed balcony with a sheltered entrance. A vertical strip of glazing and warm lighting define the frontage at dusk.",
    },
    storySections: [],
    serviceLinks: [{ label: "Architecture", href: "/services/architecture" }],
    sourceUrl: "https://www.instagram.com/info.luminexarchitects/reel/DhSZ-QtgcqI/",
    approvalNotes: {
      confirmedFields: ["Project category and supplied render set", "Location and plot size"],
      pendingConfirmation: ["Publication clearance", "Project year and built status"],
    },
  },
  {
    slug: "2-5-marla-residence-rahwali",
    title: "2.5-Marla Residence",
    summary: "A compact residence with a narrow street frontage in Rahwali Cantt.",
    location: "Kashmir Colony, Rahwali Cantt, Gujranwala",
    city: "Gujranwala",
    plotSize: "2.5 marla",
    services: ["Architecture"],
    type: "Residential",
    publicationState: "published",
    featured: false,
    sortOrder: 2,
    hero: PORTFOLIO_MEDIA["2-5-marla-front"],
    gallery: [],
    overview: {
      brief: "A compact residence with a narrow street frontage in Rahwali Cantt.",
      response: "The front elevation stacks tall glazing, a balcony and a roof terrace above the entrance. A dark frame gives the narrow façade a clear outline.",
    },
    storySections: [],
    serviceLinks: [{ label: "Architecture", href: "/services/architecture" }],
    approvalNotes: {
      confirmedFields: ["Project category and supplied render set", "Location and plot size"],
      pendingConfirmation: ["Publication clearance", "Project year and built status"],
    },
  },
  {
    slug: "9-marla-residence-mandyala-tegha",
    title: "9-Marla Residence",
    summary: "A residential design in Gujranwala with a warm palette and a distinctive street elevation.",
    location: "Village Mandyala Tegha, Gujranwala",
    city: "Gujranwala",
    plotSize: "9 marla",
    services: ["Architecture"],
    type: "Residential",
    publicationState: "published",
    featured: false,
    sortOrder: 3,
    hero: PORTFOLIO_MEDIA["9-marla-front"],
    gallery: [],
    overview: {
      brief: "A residential design in Gujranwala with a warm palette and a distinctive street elevation.",
      response: "Arched windows set the rhythm of the frontage. Terracotta-toned roof tiles and a screened balcony distinguish the main façade from the outdoor seating area.",
    },
    storySections: [],
    serviceLinks: [{ label: "Architecture", href: "/services/architecture" }],
    approvalNotes: {
      confirmedFields: ["Project category and supplied render set", "Location and plot size"],
      pendingConfirmation: ["Publication clearance", "Project year and built status"],
    },
  },
  {
    slug: "residential-interiors",
    title: "Residential Interiors",
    summary: "Interior design renders covering living, dining, kitchen and private spaces.",

    services: ["Interior Design"],
    type: "Interior design",
    publicationState: "published",
    featured: true,
    sortOrder: 4,
    hero: PORTFOLIO_MEDIA["interiors-08"],
    gallery: Object.values(PORTFOLIO_MEDIA).filter((media) => media.id.startsWith("interiors-") && media.id !== "interiors-08"),
    overview: {
      brief: "Interior design renders covering living, dining, kitchen and private spaces.",
      response: "The views show how furniture layout, joinery, finishes and lighting shape different rooms. A curtain opening connects the living and dining areas in one set of views, while the kitchen study centers on an island with seating.",
    },
    storySections: [],
    serviceLinks: [{ label: "Interior Design", href: "/services/interior-design" }],
    approvalNotes: {
      confirmedFields: ["Project category and supplied render set"],
      pendingConfirmation: ["Publication clearance", "Project year and built status", "Title and room grouping"],
    },
  },
  {
    slug: "lodge-design",
    title: "Lodge Design",
    summary: "Exterior visualization of a single-storey lodge and its outdoor deck.",

    services: ["3D Visualization"],
    type: "Lodge",
    publicationState: "published",
    featured: true,
    sortOrder: 5,
    hero: PORTFOLIO_MEDIA["lodge-06"],
    gallery: Object.values(PORTFOLIO_MEDIA).filter((media) => media.id.startsWith("lodge-") && media.id !== "lodge-06"),
    overview: {
      brief: "Exterior visualization of a single-storey lodge and its outdoor deck.",
      response: "Eye-level views show the relationship between the lodge, deck and garden. Elevated views clarify the pitched roof, entry steps and glass railing.",
    },
    storySections: [],
    serviceLinks: [{ label: "3D Visualization", href: "/services/3d-visualization" }],
    approvalNotes: {
      confirmedFields: ["Project category and supplied render set"],
      pendingConfirmation: ["Publication clearance", "Project year and built status"],
    },
  },
];

export function getPublishedProjects(): Project[] {
  return PROJECTS.filter((p) => p.publicationState === "published").sort(
    (a, b) => a.sortOrder - b.sortOrder
  );
}

export function getFeaturedProject(): Project | undefined {
  const published = getPublishedProjects();
  return published.find((p) => p.featured) ?? published[0];
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getPublishedProjects().find((p) => p.slug === slug);
}

export function getRelatedProjects(currentSlug: string): Project[] {
  return getPublishedProjects().filter((p) => p.slug !== currentSlug);
}

export function getAvailableServiceFilters(
  projects: Project[]
): ServiceCategory[] {
  const set = new Set<ServiceCategory>();
  for (const project of projects) {
    for (const service of project.services) {
      set.add(service);
    }
  }
  return Array.from(set);
}
