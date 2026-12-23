export const SITE_CONFIG = {
  name: "Luminex Architects",
  shortName: "Luminex",
  motto: "Illuminating Ideas, Building Futures",
  tagline: "Architecture, Interior Design, and 3D Visualization",
  description:
    "Luminex Architects is an architecture, interior design, and 3D visualization studio based in Bahria Town, Islamabad, Pakistan.",
  logoPath: "/images/luminex-logo.jpg",
  location: {
    area: "Bahria Town",
    city: "Islamabad",
    country: "Pakistan",
    full: "Bahria Town, Islamabad, Pakistan",
    // Confirm exact office street address and public map pin before publishing
    mapQueryUrl: "https://maps.google.com/?q=Bahria+Town+Islamabad+Pakistan",
  },
  contact: {
    phoneDisplay: "+92 346 6314556",
    phoneHref: "tel:+923466314556",
    email: "info.luminexarchitects@gmail.com",
    emailHref: "mailto:info.luminexarchitects@gmail.com",
    instagramUrl: "https://www.instagram.com/info.luminexarchitects/",
    instagramHandle: "@info.luminexarchitects",
  },
  services: ["Architecture", "Interior Design", "3D Visualization"] as const,
  nav: [
    { label: "Projects", href: "/projects" },
    { label: "Services", href: "/services" },
    { label: "Studio", href: "/studio" },
    { label: "Contact", href: "/contact" },
  ] as const,
  cta: {
    label: "Discuss Your Project",
    href: "/contact",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://luminexarchitects.com",
} as const;

export type ServiceSlug = "architecture" | "interior-design" | "3d-visualization";
