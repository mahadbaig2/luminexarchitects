import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy",
  description: `Privacy notice for ${SITE_CONFIG.name}.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="bg-plaster pb-20 pt-32 lg:pb-28 lg:pt-40">
      <div className="lx-container max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
          Legal & Data
        </p>
        <h1 className="mt-3 text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
          Privacy Notice
        </h1>
        <p className="mt-4 text-sm text-ink-muted">
          Draft notice — confirm final retention wording with the studio owner
          before public launch.
        </p>

        <div className="mt-10 space-y-8 border-t lx-hairline pt-10 text-base leading-relaxed text-ink-muted">
          <div>
            <h2 className="text-xl font-medium text-ink">
              1. Information submitted through the inquiry form
            </h2>
            <p className="mt-2">
              When you submit a project inquiry on our{" "}
              <Link href="/contact" className="text-ink underline underline-offset-4">
                Contact page
              </Link>
              , we collect the details you provide—such as your name, email
              address, optional phone number, service interest, project city,
              plot size, and brief—solely to review and respond to your inquiry.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-medium text-ink">
              2. How inquiries are delivered and stored
            </h2>
            <p className="mt-2">
              Submitted inquiries are forwarded to {SITE_CONFIG.name} via the
              configured server-side delivery provider (such as email delivery
              or an authorized studio webhook). Personal form contents are not
              written to public application logs and are not sold or shared with
              third-party marketers.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-medium text-ink">
              3. Analytics and cookies
            </h2>
            <p className="mt-2">
              This website does not run third-party advertising trackers or
              cross-site behavioral cookies. Standard server and hosting
              infrastructure may process basic request metadata (such as IP
              address for rate-limiting and security) in accordance with the
              hosting provider’s operational policies.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-medium text-ink">
              4. Contact for privacy requests
            </h2>
            <p className="mt-2">
              To request correction or deletion of an inquiry you previously
              sent, contact us at{" "}
              <a
                href={SITE_CONFIG.contact.emailHref}
                className="text-ink underline underline-offset-4"
              >
                {SITE_CONFIG.contact.email}
              </a>{" "}
              or call{" "}
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="text-ink underline underline-offset-4"
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
