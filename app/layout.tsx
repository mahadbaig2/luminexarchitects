import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Geist_Mono } from "next/font/google";
import { SITE_CONFIG } from "@/lib/site-config";
import { MotionProvider } from "@/components/MotionProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.name} — Architecture, Interior Design & 3D Visualization`,
    template: `%s — ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — Architecture, Interior Design & 3D Visualization`,
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/images/portfolio/3-marla-front.webp",
        width: 1254,
        height: 1254,
        alt: "Luminex Architects — 3-Marla Residence visualization",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — Architecture, Interior Design & 3D Visualization`,
    description: SITE_CONFIG.description,
    images: ["/images/portfolio/3-marla-front.webp"],
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#F3F0E9",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_CONFIG.siteUrl}/#organization`,
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.siteUrl,
    telephone: SITE_CONFIG.contact.phoneDisplay,
    email: SITE_CONFIG.contact.email,
    sameAs: [SITE_CONFIG.contact.instagramUrl],
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_CONFIG.location.area,
      addressRegion: SITE_CONFIG.location.city,
      addressCountry: "PK",
    },
  };

  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-plaster text-ink">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteFooter />
          <a
            href={SITE_CONFIG.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Luminex Architects on WhatsApp"
            className="fixed bottom-6 left-6 z-30 hidden min-h-11 items-center rounded-full border border-white/20 bg-charcoal px-4 text-sm font-medium text-white shadow-sm hover:bg-olive-strong lg:inline-flex"
          >
            WhatsApp
          </a>
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </body>
    </html>
  );
}
