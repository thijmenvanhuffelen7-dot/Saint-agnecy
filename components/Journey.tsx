"use client";

import { useState } from "react";
import { t } from "@/lib/content";
import type { Lang } from "@/lib/i18n";

export default function Journey({ lang }: { lang: Lang }) {
  const c = t(lang);
  const journey = c.journey;
  const [i, setI] = useState(0);
  const j = journey[i];
  return (
    <>
      <div className="tabs" role="tablist" aria-label={c.journeyLabel}>
        {journey.map((t, k) => (
          <button key={t.label} role="tab" aria-selected={k === i} aria-controls="reis-paneel" onClick={() => setI(k)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="journey" id="reis-paneel" role="tabpanel">
        <div className="jcard fade-in" key={`a${i}`}>
          <small>{j.kicker}</small>
          <h3>{j.title}</h3>
          <p>{j.body}</p>
          <ul className="arrows">
            {j.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <div className="jdark fade-in" key={`b${i}`} aria-hidden>
          <div className="flow">
            <span>{j.flow[0]}</span>
            <i />
            <span>{j.flow[1]}</span>
            <i />
            <span>{j.flow[2]}</span>
          </div>
          <h4>
            {j.dark[0]}
            <br />
            <em>{j.dark[1]}</em>
          </h4>
          <small>{c.journeyTag}</small>
        </div>
      </div>
    </>
  );
}
