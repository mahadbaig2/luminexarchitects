import Image from "next/image";
import { SITE_CONFIG } from "@/lib/site-config";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "lg";
  seamless?: boolean;
}

export function BrandLogo({
  variant = "dark",
  size = "sm",
  seamless = false,
}: BrandLogoProps) {
  const isLightText = variant === "light";
  const imgSize = size === "lg" ? 64 : 42;

  return (
    <span className="inline-flex items-center gap-3">
      <span
        className={`relative shrink-0 overflow-hidden rounded-[2px] ${
          seamless
            ? "border-0"
            : isLightText
              ? "border border-gold/45"
              : "border border-ink/15"
        } bg-charcoal`}
        style={{ width: imgSize, height: imgSize }}
      >
        <Image
          src={SITE_CONFIG.logoPath}
          alt="Luminex Architects emblem"
          width={imgSize}
          height={imgSize}
          className="h-full w-full object-cover"
          priority
        />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-semibold tracking-[0.06em] uppercase ${
            size === "lg" ? "text-lg sm:text-xl" : "text-sm sm:text-base"
          } ${isLightText ? "text-[#FAF8F4]" : "text-ink"}`}
        >
          {SITE_CONFIG.shortName}
        </span>
        <span
          className={`mt-1 font-mono text-[10px] uppercase tracking-[0.22em] ${
            isLightText ? "text-gold-light" : "text-gold-deep"
          }`}
        >
          Architects
        </span>
      </span>
    </span>
  );
}
