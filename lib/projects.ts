import type { Project, ServiceCategory } from "./types";

/**
 * Editable portfolio catalog.
 * Draft projects (`publicationState: "draft"`) are automatically excluded from
 * public routes, listings, filters, and sitemap.xml.
 */
export const PROJECTS: Project[] = [
  {
    slug: "3-marla-residence-gujranwala",
    title: "3-Marla Residence",
    summary:
      "Modern residential architecture and compact space planning for a 3-marla plot in Gujranwala, balancing street presence, daylight, and everyday family circulation.",
    location: "Village Jalhan, Hafizabad Road, Gujranwala, Pakistan",
    city: "Gujranwala",
    services: ["Architecture"],
    type: "Residential",
    style: "Modern architecture",
    plotSize: "3 marla",
    // Optional fields omitted from public table until studio confirms:
    // year, coveredArea, status
    publicationState: "published",
    featured: true,
    sortOrder: 1,
    sourceUrl: "https://www.instagram.com/info.luminexarchitects/reel/DhSZ-QtgcqI/",
    hero: {
      id: "gujranwala-hero",
      type: "image",
      category: "render",
      src: "/images/hero-3-marla-wide.jpg",
      mobileSrc: "/images/hero-3-marla-portrait.jpg",
      width: 1600,
      height: 900,
      focalPoint: "55% 45%",
      mobileFocalPoint: "50% 40%",
      alt: "Concept exterior visualization of a modern 3-marla residence with warm plaster massing, dark vertical screens, and recessed balcony.",
      caption:
        "Prototype concept visualization — awaiting final approved studio originals for the 3-Marla Residence in Gujranwala.",
      credit: "Luminex Architects (prototype visualization)",
      isPrototype: true,
      sourceNote:
        "Derived from public project brief on Instagram reel DhSZ-QtgcqI; replace with approved studio renders/photos.",
    },
    gallery: [
      {
        id: "gujranwala-exterior-portrait",
        type: "image",
        category: "render",
        src: "/images/hero-3-marla-portrait.jpg",
        width: 1200,
        height: 1600,
        focalPoint: "50% 42%",
        alt: "Vertical street-facing elevation study showing compact 3-marla massing, recessed entry, and shaded upper terrace.",
        caption:
          "Vertical elevation study: recessed thresholds and shading screens organize a compact street frontage (prototype visualization).",
        credit: "Luminex Architects (prototype visualization)",
        isPrototype: true,
      },
      {
        id: "gujranwala-interior-light",
        type: "image",
        category: "render",
        src: "/images/project-3-marla-interior.jpg",
        width: 1600,
        height: 1200,
        focalPoint: "50% 50%",
        alt: "Compact living and circulation volume with warm plaster walls, travertine floor, and natural daylight from above.",
        caption:
          "Spatial circulation study: clear sightlines and vertical daylighting prevent a narrow footprint from feeling enclosed (prototype visualization).",
        credit: "Luminex Architects (prototype visualization)",
        isPrototype: true,
      },
    ],
    overview: {
      brief:
        "Design a contemporary single-family residence on a compact 3-marla plot along Hafizabad Road in Village Jalhan, Gujranwala, prioritizing practical room proportions and an understated modern elevation.",
      constraint:
        "A 3-marla urban plot leaves narrow frontage and tight side setbacks, making circulation efficiency, privacy from the street, and natural light penetration the primary spatial challenges.",
      response:
        "The design organizes living and circulation zones cleanly across the compact footprint while using recessed balcony depth, vertical screening, and warm plaster volumes to give the facade calm proportion and shade.",
    },
    storySections: [
      {
        id: "facade-proportion",
        eyebrow: "01 / Massing & Frontage",
        heading: "Composed depth on a compact 3-marla frontage",
        body: "Rather than crowding the street elevation with ornament, the facade relies on two clear architectural moves: a recessed upper terrace for shade and privacy, and vertical dark louvres that frame openings without blocking airflow.",
        media: {
          id: "gujranwala-story-1",
          type: "image",
          category: "render",
          src: "/images/hero-3-marla-portrait.jpg",
          width: 1200,
          height: 1600,
          alt: "Street elevation study of the 3-marla residence showing recessed upper terrace and vertical screens.",
          caption: "Street elevation study — prototype visualization.",
          isPrototype: true,
        },
        layout: "split",
      },
      {
        id: "plan-circulation",
        eyebrow: "02 / Plan & Light",
        heading: "Direct circulation that preserves usable room area",
        body: "On small residential plots, wasted corridor space quickly diminishes living rooms. Aligning the stair and primary living volume keeps movement direct and allows daylight to reach deeper into the plan.",
        media: {
          id: "gujranwala-story-2",
          type: "image",
          category: "render",
          src: "/images/project-3-marla-interior.jpg",
          width: 1600,
          height: 1200,
          alt: "Interior circulation and living study with warm plaster and daylight.",
          caption: "Interior circulation & daylight study — prototype visualization.",
          isPrototype: true,
        },
        layout: "split",
      },
    ],
    serviceLinks: [
      { label: "Architecture", href: "/services/architecture" },
      { label: "3D Visualization", href: "/services/3d-visualization" },
    ],
    approvalNotes: {
      confirmedFields: [
        "Title (3-Marla Residence)",
        "Location (Village Jalhan, Hafizabad Road, Gujranwala, Pakistan)",
        "Plot size (3 marla)",
        "Type (Residential)",
        "Style (Modern architecture)",
        "Public Instagram source reel DhSZ-QtgcqI",
      ],
      pendingConfirmation: [
        "Project status & design year",
        "Covered area & floor count",
        "Approved studio render/photo originals & cleared floor plans",
        "Client attribution permission",
      ],
    },
    seo: {
      title: "3-Marla Residence, Gujranwala — Luminex Architects",
      description:
        "Modern residential architecture and compact space planning on a 3-marla plot in Village Jalhan, Hafizabad Road, Gujranwala.",
      ogImage: "/images/hero-3-marla-wide.jpg",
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

/**
 * Manifest of media assets pending final studio delivery.
 */
export const MEDIA_MANIFEST = [
  {
    key: "gujranwala-hero-wide",
    project: "3-Marla Residence (Gujranwala)",
    currentAsset: "/images/hero-3-marla-wide.jpg (prototype)",
    needed: "Approved high-resolution studio exterior render or photograph (16:9+)",
  },
  {
    key: "gujranwala-hero-portrait",
    project: "3-Marla Residence (Gujranwala)",
    currentAsset: "/images/hero-3-marla-portrait.jpg (prototype)",
    needed: "Approved portrait crop or vertical elevation still (3:4)",
  },
  {
    key: "gujranwala-walkthrough",
    project: "3-Marla Residence (Gujranwala)",
    currentAsset: "Poster only (reel DhSZ-QtgcqI referenced)",
    needed: "Approved compressed MP4 walkthrough if inline video playback is desired",
  },
  {
    key: "gujranwala-plans",
    project: "3-Marla Residence (Gujranwala)",
    currentAsset: "Omitted until cleared",
    needed: "Cleared, readable floor plans without sensitive client identifiers",
  },
] as const;
