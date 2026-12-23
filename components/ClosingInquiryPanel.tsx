import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

interface ClosingInquiryPanelProps {
  heading?: string;
  description?: string;
  serviceSlug?: string;
}

export function ClosingInquiryPanel({
  heading = "Tell us what you’re planning.",
  description = "Whether you have a plot and a rough brief or are still defining the scope of your home, we can review your requirements and outline a clear path forward.",
  serviceSlug,
}: ClosingInquiryPanelProps) {
  const contactHref = serviceSlug
    ? `${SITE_CONFIG.cta.href}?service=${encodeURIComponent(serviceSlug)}`
    : SITE_CONFIG.cta.href;

  return (
    <section
      aria-labelledby="closing-inquiry-heading"
      className="border-t lx-hairline bg-charcoal-soft text-[#FAF8F3]"
    >
      <div className="lx-container py-20 lg:py-28">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-8 lg:grid-cols-12 lg:items-end">
          <div className="md:col-span-5 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold-light">
              Start a conversation
            </p>
            <h2
              id="closing-inquiry-heading"
              className="mt-3 text-3xl font-medium leading-[1.1] tracking-[-0.025em] sm:text-4xl lg:text-5xl"
            >
              {heading}
            </h2>
            <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[#FAF8F3]/75 sm:text-lg">
              {description}
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center md:col-span-3 lg:col-span-5 lg:justify-end">
            <Link
              href={contactHref}
              className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-gold px-6 py-3.5 text-sm font-medium text-charcoal transition-colors hover:bg-gold-light active:scale-[0.98]"
            >
              <span>{SITE_CONFIG.cta.label}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={SITE_CONFIG.contact.emailHref}
              className="inline-flex items-center justify-center rounded-[2px] border border-gold/40 px-5 py-3.5 text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-white/10"
            >
              Email Studio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
