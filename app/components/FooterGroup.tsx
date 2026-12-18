"use client";

import { useId, useState, type ReactNode } from "react";

/**
 * Footer column. Below 768px it is an accordion (tap the heading to open/close);
 * from 768px up it is always open with a plain heading.
 */
export default function FooterGroup({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="border-t border-gold/15 md:border-0">
      <h3 className="font-heading text-body font-semibold text-gold">
        {/* Mobile: accordion trigger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="focus-ring flex min-h-14 w-full items-center justify-between rounded text-left md:hidden"
        >
          {title}
          <span aria-hidden="true" className="relative h-4 w-4 shrink-0">
            <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded bg-gold" />
            <span
              className={`absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 rounded bg-gold transition-transform duration-300 ${
                open ? "scale-y-0" : "scale-y-100"
              }`}
            />
          </span>
        </button>
        {/* Tablet / desktop: plain heading */}
        <span className="hidden md:block">{title}</span>
      </h3>

      <div
        id={panelId}
        className={`grid max-md:transition-[grid-template-rows] max-md:duration-300 max-md:ease-out md:grid-rows-[1fr] ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className={`overflow-hidden md:visible ${open ? "visible" : "invisible"}`}>
          <div className="pb-4 md:mt-3 md:pb-0">{children}</div>
        </div>
      </div>
    </div>
  );
}
