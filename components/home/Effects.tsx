"use client";

import { useEffect } from "react";

// Effecten die de muis volgen: het venster in de opening kantelt mee en kaarten lichten op onder de muis.
export default function Effects() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const hero = document.querySelector<HTMLElement>(".r-hero");
    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const target = e.target as Element;
        if (hero?.contains(target)) {
          hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
          hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
        }
        const card = target.closest<HTMLElement>(".bento li, .ret .form");
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--x", `${e.clientX - r.left}px`);
          card.style.setProperty("--y", `${e.clientY - r.top}px`);
        }
      });
    };
    addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
    };
  }, []);
  return null;
}
