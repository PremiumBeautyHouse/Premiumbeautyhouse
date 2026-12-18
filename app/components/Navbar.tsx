"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { CloseIcon, InstagramIcon, MenuIcon } from "./Icons";
import { INSTAGRAM_URL } from "../site";

type NavKey = "home" | "products" | "about" | "testimonials" | "contact";

const links: { key: NavKey; label: string; href: string }[] = [
  { key: "home", label: "Home", href: "#home" },
  { key: "products", label: "Products", href: "#soaps" },
  { key: "about", label: "About Us", href: "#about" },
  { key: "testimonials", label: "Testimonials", href: "#testimonials" },
  { key: "contact", label: "Contact", href: "#contact" },
];

const productLinks = [
  { label: "Soaps", href: "#soaps" },
  { label: "Creams", href: "#creams" },
  { label: "Customize Soaps", href: "#custom" },
];

/** Which nav item is highlighted while a given section is on screen. */
const sectionToNav: Record<string, NavKey> = {
  home: "home",
  soaps: "products",
  creams: "products",
  why: "products",
  custom: "products",
  about: "about",
  process: "about",
  testimonials: "testimonials",
  contact: "contact",
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<NavKey>("home");

  // Scroll-spy
  useEffect(() => {
    const sections = Object.keys(sectionToNav)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(sectionToNav[e.target.id]);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Close mobile menu on Escape / when resizing to desktop
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 h-(--nav-h) border-b border-gold/15 bg-cocoa/95 backdrop-blur supports-[backdrop-filter]:bg-cocoa/85">
      <nav className="container-main flex h-full items-center justify-between gap-4" aria-label="Main">
        <a href="#home" onClick={close} className="focus-ring rounded" aria-label="Premium Beauty House, home">
          <Logo />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-[clamp(1rem,2vw,2.5rem)] text-[clamp(0.95rem,0.9rem+0.2vw,1.125rem)] lg:flex">
          {links.map((l) =>
            l.key === "products" ? (
              <li key={l.key} className="group relative">
                <a
                  href={l.href}
                  aria-haspopup="true"
                  className={navCls(active === l.key)}
                >
                  {l.label}
                </a>
                <ul className="invisible absolute left-1/2 top-full z-10 w-52 -translate-x-1/2 translate-y-2 rounded-xl border border-gold/20 bg-cocoa-2 p-2 opacity-0 shadow-2xl transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {productLinks.map((p) => (
                    <li key={p.href}>
                      <a
                        href={p.href}
                        className="focus-ring block rounded-lg px-4 py-2.5 text-small text-on-dark hover:bg-cocoa-3 hover:text-gold-light"
                      >
                        {p.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={l.key}>
                <a href={l.href} className={navCls(active === l.key)} aria-current={active === l.key ? "true" : undefined}>
                  {l.label}
                </a>
              </li>
            ),
          )}
        </ul>

        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="focus-ring hidden h-11 w-11 place-items-center rounded-full text-on-dark transition-colors hover:text-gold-light sm:grid"
          >
            <InstagramIcon className="h-5 w-5 3xl:h-6 3xl:w-6" />
          </a>
          <a href="#soaps" onClick={close} className="btn-gold hidden sm:inline-flex">
            Shop Now
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="focus-ring grid h-11 w-11 place-items-center rounded-full text-on-dark lg:hidden"
          >
            {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-gold/15 bg-cocoa transition-[max-height] duration-300 lg:hidden ${
          open ? "max-h-[80vh]" : "max-h-0 border-t-0"
        }`}
      >
        <ul className="container-main flex flex-col py-3">
          {links.map((l) => (
            <li key={l.key}>
              <a
                href={l.href}
                onClick={close}
                className={`flex min-h-12 items-center text-body ${active === l.key ? "text-gold-light" : "text-on-dark"}`}
              >
                {l.label}
              </a>
              {l.key === "products" && (
                <ul className="mb-1 border-l border-gold/25 pl-4">
                  {productLinks.map((p) => (
                    <li key={p.href}>
                      <a href={p.href} onClick={close} className="flex min-h-11 items-center text-small text-on-dark-muted">
                        {p.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
          <li className="mt-3 flex items-center gap-3 pb-2 sm:hidden">
            <a href="#soaps" onClick={close} className="btn-gold flex-1">
              Shop Now
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="grid h-11 w-11 place-items-center rounded-full border border-gold/30 text-on-dark"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

function navCls(isActive: boolean) {
  return `focus-ring relative inline-flex min-h-11 items-center rounded transition-colors hover:text-gold-light after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-gold after:transition-transform ${
    isActive ? "text-gold-light after:scale-x-100" : "text-on-dark after:scale-x-0"
  }`;
}
