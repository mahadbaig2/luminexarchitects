import { Suspense } from "react";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { getProjectBySlug } from "@/lib/projects";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Discuss an architecture, interior design, or 3D visualization project with Luminex Architects in Bahria Town, Islamabad.",
  alternates: { canonical: "/contact" },
};

type Props = {
  searchParams: Promise<{ service?: string; project?: string }>;
};

async function ContactFormLoader({ searchParams }: Props) {
  const { service, project: projectSlug } = await searchParams;
  const matchedProject = projectSlug ? getProjectBySlug(projectSlug) : undefined;

  return (
    <InquiryForm
      key={service || "default"}
      initialServiceSlug={service}
      sourceProjectTitle={matchedProject?.title}
      sourceProjectSlug={matchedProject?.slug}
    />
  );
}

export default function ContactPage({ searchParams }: Props) {
  return (
    <section className="bg-plaster pb-20 pt-32 lg:pb-28 lg:pt-40">
      <div className="lx-container">
        <div className="mb-12 max-w-3xl lg:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            Inquiries
          </p>
          <h1 className="mt-3 text-4xl font-medium tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            Get a Quote
          </h1>
          <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-ink-muted sm:text-lg">
            Tell us the type of work and where it’s planned. You can also contact the studio directly by WhatsApp, email or phone.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="h-[540px] animate-pulse rounded-[2px] border lx-hairline bg-paper" />
              }
            >
              <ContactFormLoader searchParams={searchParams} />
            </Suspense>
          </div>

          <aside className="space-y-8 lg:col-span-4 lg:pl-6">
            <div className="rounded-[2px] border lx-hairline bg-paper p-6 sm:p-8">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                Direct Contact
              </h2>

              <a href={SITE_CONFIG.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 border lx-hairline px-4 text-sm font-medium">
                Chat on WhatsApp <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <dl className="mt-5 space-y-5 text-sm">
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
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
