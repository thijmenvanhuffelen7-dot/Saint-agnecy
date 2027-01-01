"use client";

import { useState, type CSSProperties } from "react";
import type { Lang } from "@/lib/i18n";
import { euro, prices } from "@/lib/prices";
import type { Retention } from "@/lib/retention";

const MAX = 20000;

// Rekenhulp: schuif met de campagneomzet en zie het bedrag per maand.
export default function Calculator({ lang, c }: { lang: Lang; c: Retention["price"]["calc"] }) {
  const [revenue, setRevenue] = useState(5000);
  const commission = (revenue * prices.commission) / 100;
  return (
    <div className="calc rise">
      <div>
        <h3>{c.title}</h3>
        <label htmlFor="campagneomzet">{c.label}</label>
        <strong className="calc-in">{euro(revenue, lang)}</strong>
        <input
          id="campagneomzet"
          type="range"
          min={0}
          max={MAX}
          step={500}
          value={revenue}
          aria-valuetext={euro(revenue, lang)}
          style={{ "--p": `${(revenue / MAX) * 100}%` } as CSSProperties}
          onChange={(e) => setRevenue(Number(e.target.value))}
        />
        <p className="calc-note">{c.note}</p>
      </div>
      <dl>
        <div>
          <dt>{c.fixed}</dt>
          <dd>{euro(prices.month, lang)}</dd>
        </div>
        <div>
          <dt>{c.commission}</dt>
          <dd>{euro(commission, lang)}</dd>
        </div>
        <div className="calc-sum">
          <dt>{c.total}</dt>
          <dd>{euro(prices.month + commission, lang)}</dd>
        </div>
      </dl>
    </div>
  );
}
