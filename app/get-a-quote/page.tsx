import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getProjectBySlug } from "@/lib/projects";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Get a Quote",
  description: "Tell Luminex Architects about your project and request a quote.",
  alternates: { canonical: "/get-a-quote" },
};

type Props = {
  searchParams: Promise<{ service?: string | string[]; project?: string | string[] }>;
};

async function QuoteFormLoader({ searchParams }: Props) {
  const { service, project: projectSlug } = await searchParams;
  const matchedProject = typeof projectSlug === "string" ? getProjectBySlug(projectSlug) : undefined;

  return (
    <InquiryForm
      key={typeof service === "string" ? service : "default"}
      initialServiceSlug={typeof service === "string" ? service : undefined}
      sourceProjectTitle={matchedProject?.title}
      sourceProjectSlug={matchedProject?.slug}
    />
  );
}

export default function QuotePage({ searchParams }: Props) {
  return (
    <section className="bg-plaster pb-20 pt-32 lg:pb-28 lg:pt-40">
      <div className="lx-container">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl">Get a Quote</h1>
          <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-ink-muted sm:text-lg">
            Tell us which service you need and where your project is planned.
          </p>
          <div className="mt-8">
            <Suspense fallback={<p role="status">Loading inquiry form…</p>}>
              <QuoteFormLoader searchParams={searchParams} />
            </Suspense>
          </div>
          <p className="mt-6 text-sm text-ink-muted">
            Have a general question?{" "}
            <Link href="/contact" className="font-medium text-ink underline underline-offset-4">Contact the studio</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
