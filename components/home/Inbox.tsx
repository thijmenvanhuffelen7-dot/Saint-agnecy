"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { pieces } from "@/lib/portfolio";

// De mail in het venster van de opening. Met de knoppen wissel je van mail.
export default function Inbox({ lang, label }: { lang: Lang; label: string }) {
  const [on, setOn] = useState(1);
  const [auto, setAuto] = useState(true);

  // Wisselt vanzelf van mail, tot iemand er zelf mee bezig gaat.
  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!document.hidden) setOn((i) => (i + 1) % pieces.length);
    }, 5000);
    return () => clearInterval(id);
  }, [auto]);
  // Houdt de gekozen knop in beeld als de rij op mobiel breder is dan het scherm.
  const tabs = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = tabs.current;
    const btn = row?.children[on];
    if (row && btn) row.scrollLeft += btn.getBoundingClientRect().left - row.getBoundingClientRect().left - 40;
  }, [on]);
  const stop = () => setAuto(false);

  return (
    <div className="inbox" onPointerEnter={stop} onPointerDown={stop} onFocus={stop}>
      <div className="inbox-tabs" ref={tabs} role="group" aria-label={label}>
        {pieces.map((p, i) => (
          <button key={p.file} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>
            {p[lang].shop}
          </button>
        ))}
      </div>
      <div className="inbox-view" key={on}>
        <img src={`/werk/${pieces[on].file}.webp`} width={pieces[on].w} height={pieces[on].h} alt={`${pieces[on][lang].type}, ${pieces[on][lang].shop}`} />
      </div>
    </div>
  );
}
