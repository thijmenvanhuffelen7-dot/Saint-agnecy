"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { pieces } from "@/lib/portfolio";

// De mail in het venster van de opening. Met de knoppen wissel je van mail.
export default function Inbox({ lang, label }: { lang: Lang; label: string }) {
  const [on, setOn] = useState(1);
  return (
    <div className="inbox">
      <div className="inbox-tabs" role="group" aria-label={label}>
        {pieces.map((p, i) => (
          <button key={p.file} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>
            {p[lang].shop}
          </button>
        ))}
      </div>
      <div className="inbox-view">
        <img key={on} src={`/werk/${pieces[on].file}.webp`} width={pieces[on].w} height={pieces[on].h} alt={`${pieces[on][lang].type}, ${pieces[on][lang].shop}`} />
      </div>
    </div>
  );
}
