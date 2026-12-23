export type ServiceCategory =
  | "Architecture"
  | "Interior Design"
  | "3D Visualization";

export type PublicationState = "published" | "draft";

export type MediaCategory = "render" | "photo" | "drawing" | "video";

export interface MediaAsset {
  id: string;
  type: "image" | "video";
  category: MediaCategory;
  src: string;
  posterSrc?: string;
  mobileSrc?: string;
  width: number;
  height: number;
  focalPoint?: string;
  mobileFocalPoint?: string;
  alt: string;
  caption?: string;
  credit?: string;
  /** Marks temporary prototype/concept imagery pending final approved studio originals */
  isPrototype?: boolean;
  sourceNote?: string;
}

export interface ProjectStorySection {
  id: string;
  eyebrow: string;
  heading: string;
  body: string;
  media?: MediaAsset;
  layout?: "split" | "full" | "text-only";
}

export interface DrawingGroup {
  id: string;
  title: string;
  description: string;
  items: MediaAsset[];
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  location: string;
  city: string;
  services: ServiceCategory[];
  type: string;
  style?: string;
  year?: string;
  plotSize?: string;
  coveredArea?: string;
  status?: string;
  publicationState: PublicationState;
  featured: boolean;
  sortOrder: number;
  hero: MediaAsset;
  gallery: MediaAsset[];
  walkthrough?: MediaAsset;
  drawings?: DrawingGroup[];
  overview: {
    brief: string;
    constraint?: string;
    response: string;
    outcome?: string;
  };
  storySections: ProjectStorySection[];
  relatedSlugs?: string[];
  serviceLinks: { label: string; href: string }[];
  sourceUrl?: string;
  approvalNotes: {
    confirmedFields: string[];
    pendingConfirmation: string[];
  };
  seo?: {
    title?: string;
    description?: string;
    ogImage?: string;
  };
}

export interface ServiceOffering {
  slug: "architecture" | "interior-design" | "3d-visualization";
  name: ServiceCategory;
  shortLabel: string;
  oneLiner: string;
  intro: string;
  whatItAchieves: string;
  scopeNote: string;
  scopeItems: string[];
  clientInputs: string[];
  clientOutputs: string[];
  processOverview: {
    step: string;
    title: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  previewMedia: MediaAsset;
  relatedProjectSlugs: string[];
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  phone?: string;
  service: string;
  city?: string;
  plotSizeValue?: string;
  plotSizeUnit?: "marla" | "kanal" | "sq ft" | "sq m";
  brief: string;
  timing?: string;
  sourceProject?: string;
  website?: string; // honeypot
}
