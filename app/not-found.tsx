import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center bg-plaster pb-20 pt-32">
      <div className="lx-container max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
          404 / Page Not Found
        </p>
        <h1 className="mt-3 text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
          This page is not available.
        </h1>
        <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-ink-muted sm:text-lg">
          The project or page you requested may have moved, is still in draft,
          or the link may be incorrect.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-[2px] bg-charcoal px-5 py-3 text-sm font-medium text-[#FAF8F3] transition-colors hover:bg-olive-strong"
          >
            <span>Explore Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center rounded-[2px] border lx-hairline bg-paper px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-plaster"
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-[2px] border lx-hairline px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-paper"
          >
            Contact Studio
          </Link>
        </div>
      </div>
    </section>
  );
}
