"use client";

import { useState } from "react";

type Item = { q: string; a: string };

export default function Faq({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-bone/15">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `faq-panel-${i}`;
        const buttonId = `faq-button-${i}`;
        return (
          <div key={item.q} className="border-b border-bone/15">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-start justify-between gap-6 py-7 text-left md:py-9"
              >
                <span className="font-display text-[8vw] leading-[0.95] md:text-[3.2vw]">{item.q}</span>
                <span aria-hidden className="mt-1 shrink-0 text-2xl text-saint md:text-3xl">
                  {isOpen ? "–" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="max-w-2xl pb-8 text-lg leading-relaxed text-bone/65 md:pb-10"
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
