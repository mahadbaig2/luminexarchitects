"use client";

import { useState } from "react";
import Image from "next/image";

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  priority?: boolean;
  focalPoint?: string;
  className?: string;
  containerClassName?: string;
  badge?: string;
  fitClassName?: string;
}

/**
 * Renders architectural photography/renders with explicit aspect stability
 * and a clean editorial fallback if the media request fails.
 */
export function ArchitecturalImage({
  src,
  alt,
  width,
  height,
  sizes = "(max-width: 768px) 100vw, 80vw",
  priority = false,
  focalPoint = "50% 50%",
  className = "",
  containerClassName = "",
  badge,
  fitClassName = "object-cover",
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#E5E0D5] ${containerClassName}`}
    >
      {!hasError ? (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          onError={() => setHasError(true)}
          style={{ objectPosition: focalPoint }}
          className={`h-full w-full ${fitClassName} ${className}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full min-h-[220px] w-full flex-col justify-between border border-ink/15 bg-paper p-6 text-ink-muted"
        >
          <span className="font-mono text-xs uppercase tracking-[0.14em]">
            Image unavailable
          </span>
          <p className="max-w-md text-sm leading-relaxed text-ink">{alt}</p>
        </div>
      )}
      {badge ? (
        <span className="pointer-events-none absolute left-3 top-3 rounded-[2px] bg-charcoal/80 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#FAF8F3] backdrop-blur-xs">
          {badge}
        </span>
      ) : null}
    </div>
  );
}
