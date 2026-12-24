import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Luminex Architects in Bahria Town, Islamabad by phone, email or WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="bg-plaster pb-20 pt-32 lg:pb-28 lg:pt-40">
      <div className="lx-container">
        <h1 className="text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl">Contact</h1>
        <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-ink-muted sm:text-lg">
          Reach the studio in Bahria Town, Islamabad by WhatsApp, phone or email.
        </p>
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="rounded-[2px] border lx-hairline bg-paper p-6 sm:p-8 lg:col-span-2">
        <dl className="grid gap-7 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-[0.1em] text-ink-muted">
              Studio Base
            </dt>
            <dd className="mt-1 font-medium text-ink">
              {SITE_CONFIG.location.full}
            </dd>
            <dd className="mt-1">
              <a
                href={SITE_CONFIG.location.mapQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-ink-muted underline underline-offset-4 hover:text-ink"
              >
                <span>View Bahria Town on Maps</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </dd>
          </div>

          <div>
            <dt className="text-xs uppercase tracking-[0.1em] text-ink-muted">
              Phone
            </dt>
            <dd className="mt-1">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="font-medium text-ink underline-offset-4 hover:underline"
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
            </dd>
          </div>

          <div>
            <dt className="text-xs uppercase tracking-[0.1em] text-ink-muted">
              Email
            </dt>
            <dd className="mt-1">
              <a
                href={SITE_CONFIG.contact.emailHref}
                className="break-all font-medium text-ink underline-offset-4 hover:underline"
              >
                {SITE_CONFIG.contact.email}
              </a>
            </dd>
          </div>

          <div>
            <dt className="text-xs uppercase tracking-[0.1em] text-ink-muted">
              Instagram
            </dt>
            <dd className="mt-1">
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-ink underline-offset-4 hover:underline"
              >
                <span>{SITE_CONFIG.contact.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </dd>
          </div>

          <div>
            <dt className="text-xs uppercase tracking-[0.1em] text-ink-muted">
              Facebook
            </dt>
            <dd className="mt-1">
              <a
                href={SITE_CONFIG.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-ink underline-offset-4 hover:underline"
              >
                <span>Luminex Architects</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </dd>
          </div>
        </dl>
            <a href={SITE_CONFIG.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-11 items-center gap-2 border lx-hairline px-4 text-sm font-medium">
              Chat on WhatsApp <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <aside className="rounded-[2px] bg-charcoal p-6 text-white sm:p-8">
            <h2 className="text-2xl font-medium">Planning a project?</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              Share your project location and the work you have in mind through our quote form.
            </p>
            <Link href={SITE_CONFIG.cta.href} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-[2px] bg-gold px-4 text-sm font-medium text-charcoal hover:bg-gold-light">
              {SITE_CONFIG.cta.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
