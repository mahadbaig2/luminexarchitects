import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { BackToTopButton } from "./BackToTopButton";

export function SiteFooter() {

  return (
    <footer className="bg-charcoal text-[#FAF8F3]">
      <div className="lx-container py-16 lg:py-24">
        <div className="grid grid-cols-1 gap-12 border-b lx-hairline-dark pb-14 md:grid-cols-8 lg:grid-cols-12">
          <div className="md:col-span-4 lg:col-span-5">
            <Link
              href="/"
              className="inline-block text-2xl font-semibold tracking-[-0.025em] text-[#FAF8F3]"
            >
              {SITE_CONFIG.name}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#FAF8F3]/75">
              {SITE_CONFIG.tagline}. Based in {SITE_CONFIG.location.full}.
            </p>
            <div className="mt-6">
              <Link
                href={SITE_CONFIG.cta.href}
                className="inline-flex items-center gap-2 rounded-[2px] border border-[#FAF8F3]/30 px-4 py-2.5 text-sm font-medium text-[#FAF8F3] transition-colors hover:bg-[#FAF8F3] hover:text-charcoal"
              >
                <span>{SITE_CONFIG.cta.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-2 lg:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#FAF8F3]/55">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-0.5 text-[#FAF8F3]/85 transition-colors hover:text-[#FAF8F3]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy"
                  className="inline-block py-0.5 text-[#FAF8F3]/85 transition-colors hover:text-[#FAF8F3]"
                >
                  Privacy
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 lg:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#FAF8F3]/55">
              Studio Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF8F3]/85">
              <li>{SITE_CONFIG.location.full}</li>
              <li>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-block py-0.5 underline-offset-4 hover:text-[#FAF8F3] hover:underline"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="inline-block break-all py-0.5 underline-offset-4 hover:text-[#FAF8F3] hover:underline"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-0.5 underline-offset-4 hover:text-[#FAF8F3] hover:underline"
                >
                  <span>Instagram ({SITE_CONFIG.contact.instagramHandle})</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-[#FAF8F3]/60 sm:flex-row sm:items-center">
          <p>
            © 2026 {SITE_CONFIG.name}. All rights reserved.
          </p>
          <BackToTopButton />
        </div>
      </div>
    </footer>
  );
}
