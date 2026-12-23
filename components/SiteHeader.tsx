"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SITE_CONFIG } from "@/lib/site-config";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [heroPassed, setHeroPassed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const openerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  // Observe hero sentinel on Home to switch header tone at section boundary
  useEffect(() => {
    if (!isHome) return;

    const sentinel = document.getElementById("hero-header-sentinel");
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroPassed(!entry.isIntersecting);
      },
      { threshold: 0, rootMargin: "-72px 0px 0px 0px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [isHome]);

  // Lock body scroll and manage focus trap while mobile drawer is open
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        openerRef.current?.focus();
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  // Close mobile menu on route change and move focus to main content
  const prevPathRef = useRef(pathname);
  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      setMenuOpen(false);
    }
  }, [pathname]);

  const isTransparent = isHome && !heroPassed;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 h-[72px] transition-[background-color,color,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isTransparent
            ? "border-b border-transparent bg-gradient-to-b from-charcoal/55 to-transparent text-[#FAF8F3]"
            : "border-b lx-hairline bg-paper/95 text-ink backdrop-blur-md"
        }`}
      >
        <div className="lx-container flex h-full items-center justify-between gap-6">
          <Link
            href="/"
            className="group inline-flex items-baseline gap-2.5 text-base font-semibold tracking-[-0.02em] sm:text-lg"
          >
            <span>{SITE_CONFIG.shortName}</span>
            <span
              className={`font-normal transition-opacity duration-200 ${
                isTransparent ? "text-[#FAF8F3]/80" : "text-ink-muted"
              }`}
            >
              Architects
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {SITE_CONFIG.nav.map((item) => {
              const isActive =
                pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-1 text-sm font-medium tracking-[-0.01em] transition-opacity duration-150 ${
                    isActive
                      ? "opacity-100"
                      : "opacity-80 hover:opacity-100"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="active-nav-underline"
                      aria-hidden="true"
                      transition={{
                        duration: MOTION_DURATION.micro,
                        ease: MOTION_EASE.enter,
                      }}
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-current"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={SITE_CONFIG.cta.href}
              className={`hidden items-center gap-1.5 rounded-[2px] px-4 py-2 text-sm font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.98] sm:inline-flex ${
                isTransparent
                  ? "bg-[#FAF8F3] text-charcoal hover:bg-[#EAE5DA]"
                  : "bg-charcoal text-[#FAF8F3] hover:bg-olive-strong"
              }`}
            >
              <span>{SITE_CONFIG.cta.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              ref={openerRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMenuOpen(true)}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-[2px] border transition-colors md:hidden ${
                isTransparent
                  ? "border-[#FAF8F3]/30 text-[#FAF8F3] hover:bg-[#FAF8F3]/10"
                  : "lx-hairline text-ink hover:bg-charcoal/5"
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Drawer */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={prefersReduced ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
            transition={{
              duration: MOTION_DURATION.component,
              ease: MOTION_EASE.enter,
            }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-charcoal text-[#FAF8F3] md:hidden"
          >
            <div className="lx-container flex h-[72px] items-center justify-between border-b lx-hairline-dark">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="text-lg font-semibold tracking-[-0.02em]"
              >
                {SITE_CONFIG.name}
              </Link>
              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => {
                  setMenuOpen(false);
                  openerRef.current?.focus();
                }}
                className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border lx-hairline-dark text-[#FAF8F3] transition-colors hover:bg-white/10 active:scale-[0.96]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation"
              className="lx-container flex flex-1 flex-col justify-center gap-5 py-8"
            >
              {SITE_CONFIG.nav.map((item, idx) => {
                const isActive =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

                return (
                  <motion.div
                    key={item.href}
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: MOTION_DURATION.component,
                      delay: prefersReduced ? 0 : 0.05 + idx * 0.05,
                      ease: MOTION_EASE.enter,
                    }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-baseline justify-between border-b lx-hairline-dark pb-4 text-3xl font-medium tracking-[-0.025em]"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-[#FAF8F3]/60">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}

              <div className="pt-4">
                <Link
                  href={SITE_CONFIG.cta.href}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-[#FAF8F3] px-5 py-3.5 text-base font-medium text-charcoal transition-colors hover:bg-[#EAE5DA] active:scale-[0.99]"
                >
                  <span>{SITE_CONFIG.cta.label}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>

            <div className="lx-container border-t lx-hairline-dark py-6 text-sm text-[#FAF8F3]/80">
              <p className="mb-2 text-xs uppercase tracking-[0.12em] text-[#FAF8F3]/55">
                {SITE_CONFIG.location.full}
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="underline-offset-4 hover:underline"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="underline-offset-4 hover:underline"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
