"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { StarIcon } from "./Icons";

export type Testimonial = { quote: string; name: string };

const AUTOPLAY_MS = 5000;

/**
 * Scroll-snap slider: 1 full card on mobile, 2 on tablet, 3 from 1024px.
 * Swipe / trackpad scroll works natively; Previous / Next / dots move one card.
 * Autoplays, pauses on hover, focus or touch, and respects reduced motion.
 */
export default function TestimonialSlider({ items }: { items: Testimonial[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [positions, setPositions] = useState(1);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  const getStep = useCallback(() => {
    const el = track.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return 0;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    return first.offsetWidth + gap;
  }, []);

  const measure = useCallback(() => {
    const el = track.current;
    const step = getStep();
    if (!el || !step) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const visible = Math.max(1, Math.round((el.clientWidth + gap) / step));
    const pos = Math.max(1, items.length - visible + 1);
    setPositions(pos);
    setIndex(Math.min(pos - 1, Math.round(el.scrollLeft / step)));
  }, [getStep, items.length]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    measure();
    const onScroll = () => {
      const step = getStep();
      if (step) setIndex(Math.round(el.scrollLeft / step));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, [measure, getStep]);

  const goTo = useCallback(
    (i: number) => {
      const el = track.current;
      if (!el) return;
      const n = ((i % positions) + positions) % positions; // wrap around
      el.scrollTo({ left: n * getStep(), behavior: reduced ? "auto" : "smooth" });
    },
    [positions, getStep, reduced],
  );

  // Autoplay
  useEffect(() => {
    if (paused || reduced || positions < 2) return;
    const t = setTimeout(() => goTo(index + 1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [index, paused, reduced, positions, goTo]);

  const ctrl =
    "focus-ring inline-flex min-h-11 items-center rounded-full border border-gold/50 px-5 text-small font-semibold text-ink transition-colors hover:bg-gold/15";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Customer reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <ul
        ref={track}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto py-4 [scrollbar-width:none] lg:gap-6 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((t, i) => (
          <li
            key={t.name}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}`}
            className="shrink-0 basis-full snap-start sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-3rem)/3)]"
          >
            <figure className="flex h-full flex-col gap-3 rounded-2xl bg-white/80 p-5 shadow-[0_10px_30px_-20px_rgb(43_29_20/0.5)] ring-1 ring-gold/15 sm:flex-row sm:gap-4 lg:p-6 3xl:p-8">
              <div className="flex items-center gap-3 sm:block">
                <span
                  aria-hidden="true"
                  className="grid h-[clamp(48px,3.5vw,64px)] w-[clamp(48px,3.5vw,64px)] shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold-light to-gold-dark font-heading text-lg font-semibold text-cocoa"
                >
                  {t.name.charAt(0)}
                </span>
                {/* mobile: stars + name next to avatar */}
                <div className="sm:hidden">
                  <Stars />
                  <p className="mt-1 text-body font-semibold text-ink">{t.name}</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col">
                <div className="hidden sm:block">
                  <Stars />
                </div>
                <blockquote className="text-body text-ink sm:mt-2">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-auto hidden pt-3 text-body font-semibold text-ink sm:block">
                  &ndash; {t.name}
                </figcaption>
              </div>
            </figure>
          </li>
        ))}
      </ul>

      {positions > 1 && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:mt-6 sm:flex-nowrap sm:gap-5">
          <button type="button" onClick={() => goTo(index - 1)} className={ctrl}>
            Previous
          </button>
          <div className="order-first flex w-full items-center justify-center sm:order-none sm:w-auto">
            {Array.from({ length: positions }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to review ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className="focus-ring grid h-11 w-6 place-items-center rounded-full"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all ${
                    i === index ? "w-6 bg-gold-dark" : "w-2.5 bg-gold/35"
                  }`}
                />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => goTo(index + 1)} className={ctrl}>
            Next
          </button>
        </div>
      )}
    </div>
  );
}

function Stars() {
  return (
    <div className="flex gap-0.5 text-gold" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, s) => (
        <StarIcon key={s} className="h-4 w-4 3xl:h-5 3xl:w-5" />
      ))}
    </div>
  );
}
