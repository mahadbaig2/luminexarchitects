"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

const SERVICE_OPTIONS = [
  "Architecture",
  "Interior Design",
  "3D Visualization",
  "I'm not sure yet",
] as const;

const PLOT_UNITS = ["marla", "kanal", "sq ft", "sq m"] as const;

const TIMING_OPTIONS = [
  "Ready to start now",
  "Within 1–3 months",
  "Planning ahead (3+ months)",
] as const;

const SLUG_TO_SERVICE: Record<string, string> = {
  architecture: "Architecture",
  "interior-design": "Interior Design",
  "3d-visualization": "3D Visualization",
};

interface InquiryFormProps {
  initialServiceSlug?: string;
  sourceProjectTitle?: string;
  sourceProjectSlug?: string;
}

export function InquiryForm({
  initialServiceSlug,
  sourceProjectTitle,
  sourceProjectSlug,
}: InquiryFormProps) {
  const mappedInitialService = initialServiceSlug
    ? SLUG_TO_SERVICE[initialServiceSlug.toLowerCase()] ?? "Architecture"
    : "Architecture";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(mappedInitialService);
  const [city, setCity] = useState("");
  const [plotSizeValue, setPlotSizeValue] = useState("");
  const [plotSizeUnit, setPlotSizeUnit] =
    useState<(typeof PLOT_UNITS)[number]>("marla");
  const [timing, setTiming] = useState("");
  const [brief, setBrief] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");

  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const statusRegionRef = useRef<HTMLDivElement>(null);

  const showPlotFields =
    service === "Architecture" || service === "I'm not sure yet";

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!SERVICE_OPTIONS.includes(service as (typeof SERVICE_OPTIONS)[number])) {
      errors.service = "Please select a service.";
    }
    if (brief.trim().length < 10) {
      errors.brief =
        "Please share a short description of your project (at least 10 characters).";
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus("error");
      setServerMessage("Please correct the highlighted fields below.");
      requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    setFieldErrors({});
    setServerMessage("");
    setStatus("submitting");

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service,
          city: city.trim(),
          plotSizeValue: showPlotFields ? plotSizeValue.trim() : "",
          plotSizeUnit: showPlotFields ? plotSizeUnit : "",
          timing,
          brief: brief.trim(),
          sourceProject: sourceProjectSlug || "",
          website,
        }),
      });

      const data = (await response.json()) as {
        ok: boolean;
        message?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus("error");
        setServerMessage(
          data.message ||
            "Your inquiry could not be sent. Please email or call Luminex Architects directly."
        );
        requestAnimationFrame(() => {
          errorSummaryRef.current?.focus();
        });
        return;
      }

      setStatus("success");
      setServerMessage(
        "Thank you. Your inquiry has been received by Luminex Architects."
      );
      requestAnimationFrame(() => {
        statusRegionRef.current?.focus();
      });
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error while sending your inquiry. Please email or call the studio directly."
      );
      requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
    }
  };

  if (status === "success") {
    return (
      <div
        ref={statusRegionRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="rounded-[2px] border lx-hairline bg-paper p-8 outline-none sm:p-10"
      >
        <div className="flex items-start gap-3 text-olive-strong">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-ink">
              Inquiry sent
            </h2>
            <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-ink-muted">
              {serverMessage} We review new project briefs and respond via{" "}
              <span className="text-ink">{email}</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setBrief("");
                setFullName("");
                setEmail("");
                setPhone("");
                setCity("");
                setPlotSizeValue("");
              }}
              className="mt-6 inline-flex items-center rounded-[2px] border lx-hairline px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-plaster"
            >
              Send another inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[2px] border lx-hairline bg-paper p-6 sm:p-10"
    >
      {sourceProjectTitle ? (
        <div className="mb-6 rounded-[2px] border lx-hairline bg-plaster px-4 py-3 text-sm text-ink">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
            Referenced project:{" "}
          </span>
          <span className="font-medium">{sourceProjectTitle}</span>
        </div>
      ) : null}

      {status === "error" && serverMessage ? (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          className="mb-6 rounded-[2px] border border-[#8B2E2E]/35 bg-[#8B2E2E]/5 p-4 text-sm text-[#6B1D1D] outline-none"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div className="space-y-3">
              <p className="font-medium">{serverMessage}</p>
              {Object.keys(fieldErrors).length > 0 ? (
                <ul className="list-disc pl-4 text-xs">
                  {Object.entries(fieldErrors).map(([key, msg]) => (
                    <li key={key}>
                      <a href={`#field-${key}`} className="underline">
                        {msg}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="inline-flex items-center gap-1 rounded-[2px] bg-charcoal px-3 py-1.5 text-xs font-medium text-[#FAF8F3]"
                >
                  <span>Email Luminex</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-1 rounded-[2px] border border-charcoal/30 px-3 py-1.5 text-xs font-medium text-ink"
                >
                  <span>Call {SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Honeypot field hidden from users and assistive tech */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="field-website">Website</label>
        <input
          id="field-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="field-fullName"
            className="block text-sm font-medium text-ink"
          >
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            id="field-fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={
              fieldErrors.fullName ? "error-fullName" : undefined
            }
            className="mt-2 block w-full rounded-[2px] border lx-hairline bg-plaster px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60"
            placeholder="Your name"
          />
          {fieldErrors.fullName ? (
            <p id="error-fullName" className="mt-1.5 text-xs text-[#8B2E2E]">
              {fieldErrors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="field-email"
            className="block text-sm font-medium text-ink"
          >
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="field-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "error-email" : undefined}
            className="mt-2 block w-full rounded-[2px] border lx-hairline bg-plaster px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60"
            placeholder="you@example.com"
          />
          {fieldErrors.email ? (
            <p id="error-email" className="mt-1.5 text-xs text-[#8B2E2E]">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="field-phone"
            className="block text-sm font-medium text-ink"
          >
            Phone <span className="text-xs font-normal text-ink-muted">(optional)</span>
          </label>
          <input
            id="field-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-2 block w-full rounded-[2px] border lx-hairline bg-plaster px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60"
            placeholder="+92 300 0000000"
          />
        </div>

        <div>
          <label
            htmlFor="field-service"
            className="block text-sm font-medium text-ink"
          >
            Service <span aria-hidden="true">*</span>
          </label>
          <select
            id="field-service"
            name="service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            aria-invalid={Boolean(fieldErrors.service)}
            className="mt-2 block w-full rounded-[2px] border lx-hairline bg-plaster px-3.5 py-2.5 text-base text-ink"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="field-city"
            className="block text-sm font-medium text-ink"
          >
            Project city or area{" "}
            <span className="text-xs font-normal text-ink-muted">(optional)</span>
          </label>
          <input
            id="field-city"
            name="city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="mt-2 block w-full rounded-[2px] border lx-hairline bg-plaster px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60"
            placeholder="e.g. Bahria Town Islamabad, Gujranwala"
          />
        </div>

        {showPlotFields ? (
          <div>
            <label
              htmlFor="field-plotSizeValue"
              className="block text-sm font-medium text-ink"
            >
              Plot size{" "}
              <span className="text-xs font-normal text-ink-muted">(optional)</span>
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="field-plotSizeValue"
                name="plotSizeValue"
                type="text"
                inputMode="decimal"
                value={plotSizeValue}
                onChange={(e) => setPlotSizeValue(e.target.value)}
                className="block w-full rounded-[2px] border lx-hairline bg-plaster px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60"
                placeholder="e.g. 3, 5, 10"
              />
              <select
                aria-label="Plot size unit"
                name="plotSizeUnit"
                value={plotSizeUnit}
                onChange={(e) =>
                  setPlotSizeUnit(e.target.value as (typeof PLOT_UNITS)[number])
                }
                className="shrink-0 rounded-[2px] border lx-hairline bg-plaster px-3 py-2.5 text-sm text-ink"
              >
                {PLOT_UNITS.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ) : null}

        <div className="sm:col-span-2">
          <label
            htmlFor="field-timing"
            className="block text-sm font-medium text-ink"
          >
            Expected timing{" "}
            <span className="text-xs font-normal text-ink-muted">(optional)</span>
          </label>
          <select
            id="field-timing"
            name="timing"
            value={timing}
            onChange={(e) => setTiming(e.target.value)}
            className="mt-2 block w-full rounded-[2px] border lx-hairline bg-plaster px-3.5 py-2.5 text-base text-ink"
          >
            <option value="">Select a timeframe</option>
            {TIMING_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="field-brief"
            className="block text-sm font-medium text-ink"
          >
            Project brief <span aria-hidden="true">*</span>
          </label>
          <p id="helper-brief" className="mt-1 text-xs text-ink-muted">
            Tell us what you are planning, your room or scope priorities, and
            what help you need.
          </p>
          <textarea
            id="field-brief"
            name="brief"
            required
            rows={5}
            maxLength={2500}
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            aria-invalid={Boolean(fieldErrors.brief)}
            aria-describedby={
              fieldErrors.brief ? "helper-brief error-brief" : "helper-brief"
            }
            className="mt-2 block w-full rounded-[2px] border lx-hairline bg-plaster px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60"
            placeholder="Share your plot status, approximate rooms, or visualization needs..."
          />
          {fieldErrors.brief ? (
            <p id="error-brief" className="mt-1.5 text-xs text-[#8B2E2E]">
              {fieldErrors.brief}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-ink-muted">
          We never share your project details with third parties.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center gap-2 rounded-[2px] bg-charcoal px-6 py-3 text-sm font-medium text-[#FAF8F3] transition-colors hover:bg-olive-strong disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>{status === "submitting" ? "Sending inquiry..." : "Send Inquiry"}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
