"use client";

import { useRef, type ReactNode } from "react";

// Rij die je opzij schuift, met pijlen erboven.
export default function Carousel({ children, head, prev, next }: { children: ReactNode; head: ReactNode; prev: string; next: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const go = (dir: number) => {
    const el = ref.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: smooth ? "smooth" : "auto" });
  };
  return (
    <>
      <div className="wrap car-top">
        <div>{head}</div>
        <div className="car-nav">
          {[-1, 1].map((d) => (
            <button key={d} type="button" onClick={() => go(d)} aria-label={d < 0 ? prev : next}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
                <path d={d < 0 ? "M19 12H5m6-6-6 6 6 6" : "M5 12h14m-6-6 6 6-6 6"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>
      </div>
      <ul className="work" ref={ref}>
        {children}
      </ul>
    </>
  );
}
