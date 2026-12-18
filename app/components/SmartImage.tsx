"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = Omit<ImageProps, "onError"> & {
  /** Shown when the image file is missing (e.g. before you add your photos). */
  fallback?: ReactNode;
};

/**
 * next/image wrapper (always `fill`; parent must be `relative` with an aspect-ratio).
 * If the file in /public/images is missing, it shows a soft branded placeholder
 * instead of a broken image icon.
 */
export default function SmartImage({ fallback, alt, ...props }: Props) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // Catch errors that fired before React hydrated.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_20%,#f6dfc3,#e8c9a5_55%,#d8b38a)] p-3 text-center text-tiny font-medium text-ink/70"
      >
        {fallback ?? alt}
      </div>
    );
  }

  return <Image ref={ref} alt={alt} fill {...props} onError={() => setFailed(true)} />;
}
