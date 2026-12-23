import { NextResponse } from "next/server";

const ALLOWED_SERVICES = new Set([
  "Architecture",
  "Interior Design",
  "3D Visualization",
  "I'm not sure yet",
]);

const ALLOWED_UNITS = new Set(["marla", "kanal", "sq ft", "sq m"]);

// Simple in-memory rate limiter per IP (resets on cold start)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || entry.resetAt < now) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          code: "RATE_LIMITED",
          message:
            "Too many inquiries sent recently. Please wait a few minutes or contact the studio directly by email or phone.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Record<string, unknown>;

    // Honeypot check
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const fullName =
      typeof body.fullName === "string" ? body.fullName.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const service = typeof body.service === "string" ? body.service.trim() : "";
    const city = typeof body.city === "string" ? body.city.trim() : "";
    const plotSizeValue =
      typeof body.plotSizeValue === "string" ? body.plotSizeValue.trim() : "";
    const plotSizeUnit =
      typeof body.plotSizeUnit === "string" ? body.plotSizeUnit.trim() : "";
    const brief = typeof body.brief === "string" ? body.brief.trim() : "";
    const timing = typeof body.timing === "string" ? body.timing.trim() : "";
    const sourceProject =
      typeof body.sourceProject === "string" ? body.sourceProject.trim() : "";

    const fieldErrors: Record<string, string> = {};

    if (!fullName || fullName.length < 2 || fullName.length > 120) {
      fieldErrors.fullName = "Please enter your full name (2–120 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || email.length > 160 || !emailRegex.test(email)) {
      fieldErrors.email = "Please enter a valid email address.";
    }

    if (phone && phone.length > 32) {
      fieldErrors.phone = "Phone number is too long.";
    }

    if (!ALLOWED_SERVICES.has(service)) {
      fieldErrors.service = "Please select a valid service option.";
    }

    if (city.length > 120) {
      fieldErrors.city = "City or area must be under 120 characters.";
    }

    if (plotSizeValue.length > 24) {
      fieldErrors.plotSizeValue = "Plot size value is too long.";
    }

    if (plotSizeUnit && !ALLOWED_UNITS.has(plotSizeUnit)) {
      fieldErrors.plotSizeUnit = "Please select a valid plot size unit.";
    }

    if (!brief || brief.length < 10 || brief.length > 2500) {
      fieldErrors.brief =
        "Please share a brief description of your project (10–2500 characters).";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          message: "Please check the highlighted fields.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail =
      process.env.INQUIRY_TO_EMAIL || "info.luminexarchitects@gmail.com";
    const fromEmail =
      process.env.INQUIRY_FROM_EMAIL ||
      "Luminex Website <onboarding@resend.dev>";
    const webhookUrl = process.env.INQUIRY_WEBHOOK_URL;

    const formattedPlot = plotSizeValue
      ? `${plotSizeValue} ${plotSizeUnit || "marla"}`
      : "Not provided";

    if (resendKey) {
      const textBody = [
        `New Project Inquiry — Luminex Architects`,
        `Name: ${fullName}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        `Service: ${service}`,
        `City / Area: ${city || "Not provided"}`,
        `Plot Size: ${formattedPlot}`,
        `Timing: ${timing || "Not specified"}`,
        sourceProject ? `Referenced Project: ${sourceProject}` : null,
        ``,
        `Project Brief:`,
        brief,
      ]
        .filter(Boolean)
        .join("\n");

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `New Inquiry: ${service} — ${fullName}`,
          text: textBody,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            code: "DELIVERY_FAILED",
            message:
              "We could not deliver your inquiry right now. Please email or call the studio directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true }, { status: 200 });
    }

    if (webhookUrl) {
      const webhookHeaders: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (process.env.INQUIRY_WEBHOOK_SECRET) {
        webhookHeaders["x-webhook-secret"] =
          process.env.INQUIRY_WEBHOOK_SECRET;
      }

      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: webhookHeaders,
        body: JSON.stringify({
          fullName,
          email,
          phone,
          service,
          city,
          plotSize: formattedPlot,
          timing,
          sourceProject,
          brief,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            code: "DELIVERY_FAILED",
            message:
              "We could not deliver your inquiry right now. Please email or call the studio directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true }, { status: 200 });
    }

    // No server-side delivery provider configured: fail honestly
    return NextResponse.json(
      {
        ok: false,
        code: "PROVIDER_NOT_CONFIGURED",
        message:
          "Online form delivery is not yet configured on this server. Please email or call Luminex Architects directly using the links below.",
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "SERVER_ERROR",
        message:
          "An unexpected error occurred while sending your inquiry. Please email or call the studio directly.",
      },
      { status: 500 }
    );
  }
}
