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
    whatsappHref: "https://wa.me/923466314556?text=Hello%20Luminex%20Architects%2C%20I%20would%20like%20to%20discuss%20a%20project.",
    phoneHref: "tel:+923466314556",
    email: "info.luminexarchitects@gmail.com",
    emailHref: "mailto:info.luminexarchitects@gmail.com",
    facebookUrl: "https://www.facebook.com/share/1Dwh2yDN98/",
    instagramUrl: "https://www.instagram.com/info.luminexarchitects/",
    instagramHandle: "@info.luminexarchitects",
  },
  services: ["Architecture", "Interior Design", "3D Visualization", "Site Supervision", "Construction Services"] as const,
  nav: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/studio" },
    { label: "Contact", href: "/contact" },
  ] as const,
  cta: {
    label: "Get a Quote",
    href: "/get-a-quote",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://luminexarchitects.vercel.app",
} as const;
