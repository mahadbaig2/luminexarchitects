import type { ServiceOffering } from "./types";

export const SERVICES: ServiceOffering[] = [
  {
    slug: "architecture",
    name: "Architecture",
    shortLabel: "Architecture",
    oneLiner:
      "Site-responsive residential planning, clear circulation, and composed exterior form built around everyday life.",
    intro:
      "We design residences from the plot dimensions outward—resolving room proportions, privacy, natural light, and street presence before a single foundation line is drawn.",
    whatItAchieves:
      "A clear, buildable architectural direction that makes every marla work harder, reduces wasted corridor space, and gives your home lasting exterior poise.",
    scopeNote:
      "Specific deliverable packages and drawing schedules are confirmed per project brief.",
    scopeItems: [
      "Site and plot-constraint analysis (setbacks, orientation, street frontage)",
      "Functional space planning and room-to-room circulation",
      "Exterior massing, elevation composition, and shading strategy",
      "Daylight, ventilation, and privacy coordination",
    ],
    clientInputs: [
      "Plot dimensions, location, and society/authority bylaws",
      "Family size, room requirements, and lifestyle priorities",
      "Approximate budget range and target timeline",
    ],
    clientOutputs: [
      "Concept floor plans and spatial zoning options",
      "Exterior elevation studies and material direction",
      "Confirmed design package tailored to your project stage",
    ],
    processOverview: [
      {
        step: "01",
        title: "Brief & Plot Review",
        description:
          "We review your plot size, orientation, bylaws, and how your household uses each space daily.",
      },
      {
        step: "02",
        title: "Plan & Massing",
        description:
          "We organize circulation, light wells, and room proportions first, then shape the exterior volumes around them.",
      },
      {
        step: "03",
        title: "Design Refinement",
        description:
          "We test materials, facade depth, and openings through drawings and 3D views so decisions are clear before site execution.",
      },
    ],
    faqs: [
      {
        question: "Do I need a finalized brief before reaching out?",
        answer:
          "No. Many clients start with a plot size and a rough list of rooms. We help structure the brief during our initial conversation.",
      },
      {
        question: "Do you work outside Islamabad?",
        answer:
          "Yes. While our studio is based in Bahria Town, Islamabad, we take on residential commissions across Pakistan, including our 3-marla residence in Gujranwala.",
      },
    ],
    previewMedia: {
      id: "service-arch-preview",
      type: "image",
      category: "photo",
      src: "/images/service-architecture.jpg",
      width: 1600,
      height: 1200,
      alt: "Architectural material threshold of warm plaster, dark aluminum mullion, and oak timber in raking daylight.",
      caption: "Material threshold & facade proportion study (prototype visual).",
      isPrototype: true,
    },
    relatedProjectSlugs: ["3-marla-residence-gujranwala"],
  },
  {
    slug: "interior-design",
    name: "Interior Design",
    shortLabel: "Interior Design",
    oneLiner:
      "Calm, tactile interiors where layout, lighting, and custom millwork support daily routines.",
    intro:
      "Interior architecture is more than surface finishes. We align furniture layout, ceiling planes, lighting warmth, and joinery so rooms feel cohesive and effortless to live in.",
    whatItAchieves:
      "Rooms with balanced scale, practical storage, glare-free lighting, and a coherent palette of stone, timber, and plaster.",
    scopeNote:
      "Detailed room-by-room deliverable lists are tailored to whether the project is a new build or an interior fit-out.",
    scopeItems: [
      "Interior spatial layout and furniture placement",
      "Custom joinery, kitchen, and wardrobe design direction",
      "Material, stone, timber, and surface palette curation",
      "Ambient, task, and architectural lighting coordination",
    ],
    clientInputs: [
      "Architectural floor plans or measured site dimensions",
      "Preferred atmosphere, functional storage needs, and lifestyle notes",
      "Target finish tier and timeline",
    ],
    clientOutputs: [
      "Room-by-room layout and spatial flow studies",
      "Material and finish direction boards",
      "3D interior views for key living spaces prior to execution",
    ],
    processOverview: [
      {
        step: "01",
        title: "Spatial Audit",
        description:
          "We evaluate room proportions, natural light direction, and everyday movement paths.",
      },
      {
        step: "02",
        title: "Material & Lighting Direction",
        description:
          "We establish a restrained material palette and layer natural and artificial light to define mood and function.",
      },
      {
        step: "03",
        title: "Detail & Review",
        description:
          "Key views and joinery intentions are reviewed together so you know how the finished rooms will feel.",
      },
    ],
    faqs: [
      {
        question: "Can you design interiors for an already-constructed house?",
        answer:
          "Yes. We work on both new residences alongside architecture and standalone interior transformations.",
      },
    ],
    previewMedia: {
      id: "service-int-preview",
      type: "image",
      category: "photo",
      src: "/images/service-interiors.jpg",
      width: 1600,
      height: 1200,
      alt: "Contemporary residential living room with limestone floors, walnut millwork, and soft natural daylight.",
      caption: "Interior atmosphere & joinery study (prototype visual).",
      isPrototype: true,
    },
    relatedProjectSlugs: ["3-marla-residence-gujranwala"],
  },
  {
    slug: "3d-visualization",
    name: "3D Visualization",
    shortLabel: "3D Visualization",
    oneLiner:
      "Photorealistic exterior and interior renders that clarify scale, materials, and light before construction.",
    intro:
      "Drawings alone can leave clients guessing how a facade or room will actually feel. Our 3D visualization service translates plans into accurate, atmospheric stills and walkthroughs.",
    whatItAchieves:
      "Confident material and lighting decisions before site work begins—reducing costly changes during construction.",
    scopeNote:
      "Each sample clearly distinguishes still renders from walkthrough studies. Turnaround depends on model complexity.",
    scopeItems: [
      "Photorealistic exterior daylight and dusk renders",
      "Interior atmosphere, material, and lighting studies",
      "Architectural walkthroughs for spatial clarity",
      "Design-option comparisons for facade or finish decisions",
    ],
    clientInputs: [
      "2D CAD drawings, sketches, or 3D base models",
      "Material references, facade notes, or mood direction",
      "Required camera angles or walkthrough focus areas",
    ],
    clientOutputs: [
      "High-resolution still renders (daylight and/or dusk)",
      "Material and lighting verification views",
      "Optional animated walkthrough sequences",
    ],
    processOverview: [
      {
        step: "01",
        title: "Model & Camera Setup",
        description:
          "We build accurate architectural geometry from your plans and lock key human-eye camera angles.",
      },
      {
        step: "02",
        title: "Light & Material Calibration",
        description:
          "We test plaster, stone, timber, and glazing under realistic daylight and evening lighting.",
      },
      {
        step: "03",
        title: "Final High-Res Output",
        description:
          "After your review on draft views, we deliver crisp, print- and presentation-ready stills or walkthroughs.",
      },
    ],
    faqs: [
      {
        question: "Can we commission 3D visualization without full architecture?",
        answer:
          "Yes. We provide standalone 3D visualization for homeowners, builders, and partner practices who already have 2D plans.",
      },
    ],
    previewMedia: {
      id: "service-vis-preview",
      type: "image",
      category: "render",
      src: "/images/service-visualization.jpg",
      width: 1600,
      height: 1200,
      alt: "Photorealistic 3D architectural visualization render of a modern residence at dusk with warm interior light.",
      caption: "3D exterior dusk visualization study (prototype visual).",
      isPrototype: true,
    },
    relatedProjectSlugs: ["3-marla-residence-gujranwala"],
  },
];

export function getServiceBySlug(slug: string): ServiceOffering | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
