"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";
import Logo from "./Logo";
import TransitionLink from "./TransitionLink";
import { gsap, prefersReducedMotion } from "./motion";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;
    document.body.style.overflow = open ? "hidden" : "";
    const links = el.querySelectorAll("[data-menu-item]");
    if (prefersReducedMotion()) {
      gsap.set(el, { autoAlpha: open ? 1 : 0 });
      gsap.set(links, { y: 0 });
      return;
    }
    if (open) {
      gsap.to(el, { autoAlpha: 1, duration: 0.4, ease: "power2.out" });
      gsap.fromTo(links, { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.06, delay: 0.1 });
    } else {
      gsap.to(el, { autoAlpha: 0, duration: 0.35, ease: "power2.in" });
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-bone focus:px-4 focus:py-2 focus:text-ink">
        Naar inhoud
      </a>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-bone/10 bg-ink/90 backdrop-blur-md">
        <div className="container-x flex items-center justify-between py-5 md:py-7">
          <TransitionLink href="/" aria-label="Saint Agency, naar home" className="text-bone">
            <Logo className="text-[1.35rem] md:text-[1.6rem]" />
          </TransitionLink>

          <nav aria-label="Hoofdmenu" className="hidden items-center gap-10 md:flex">
            {nav.map((item) => (
              <TransitionLink
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="link-line text-[0.8rem] uppercase tracking-[0.18em] text-bone aria-[current=page]:[background-size:100%_1px]"
              >
                {item.label}
              </TransitionLink>
            ))}
            <TransitionLink
              href="/contact"
              className="link-line text-[0.8rem] uppercase tracking-[0.18em] text-bone"
            >
              Gratis analyse
            </TransitionLink>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobiel-menu"
            className="relative z-[60] flex h-11 w-11 items-center justify-center md:hidden"
          >
            <span className="sr-only">{open ? "Menu sluiten" : "Menu openen"}</span>
            <span className={`absolute h-px w-6 bg-bone transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-1"}`} />
            <span className={`absolute h-px w-6 bg-bone transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </div>
      </header>

      <div
        ref={menuRef}
        id="mobiel-menu"
        className="invisible fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-28 opacity-0 md:hidden"
        aria-hidden={!open}
      >
        <nav aria-label="Mobiel menu" className="flex flex-col gap-2">
          {[{ href: "/", label: "Home" }, ...nav].map((item) => (
            <span key={item.href} className="block overflow-hidden">
              <TransitionLink
                href={item.href}
                data-menu-item
                tabIndex={open ? 0 : -1}
                className="block font-display text-[17vw] text-bone"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </TransitionLink>
            </span>
          ))}
        </nav>
        <div className="flex flex-col gap-4 text-sm text-bone/60">
          <TransitionLink
            href="/contact"
            data-menu-item
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            className="inline-flex w-fit items-center gap-3 rounded-full bg-bone px-6 py-3 text-sm font-medium text-ink"
          >
            Gratis analyse aanvragen
          </TransitionLink>
          <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1}>{site.email}</a>
          <a href={site.instagramUrl} tabIndex={open ? 0 : -1} target="_blank" rel="noreferrer">@{site.instagram}</a>
        </div>
      </div>
    </>
  );
}
