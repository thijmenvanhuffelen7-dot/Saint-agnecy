"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { retention } from "@/lib/retention";

// Rekensom: nieuwe klanten x extra terugkerende klanten x bestelbedrag.
export default function Calc({ lang }: { lang: Lang }) {
  const c = retention[lang].calc;
  const [customers, setCustomers] = useState(300);
  const [order, setOrder] = useState(55);
  const [extra, setExtra] = useState(10);
  const locale = lang === "en" ? "en-GB" : "nl-NL";
  const euro = (n: number) =>
    new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
  const num = (n: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(n);
  const orders = Math.round((customers * extra) / 100);
  const month = orders * order;

  const rows = [
    { id: "c-klanten", label: c.customers, value: customers, set: setCustomers, min: 50, max: 3000, step: 50, text: num(customers) },
    { id: "c-bedrag", label: c.order, value: order, set: setOrder, min: 15, max: 250, step: 5, text: euro(order) },
    { id: "c-extra", label: c.extra, value: extra, set: setExtra, min: 1, max: 30, step: 1, text: `${extra} ${c.of100}` },
  ];

  return (
    <div className="r-wrap calc">
      <div className="calc-in">
        <h2 className="rise">{c.h2}</h2>
        <p className="rise calc-lead">{c.lead}</p>
        {rows.map((r) => (
          <div className="slide rise" key={r.id}>
            <label htmlFor={r.id}>{r.label}</label>
            <output htmlFor={r.id}>{r.text}</output>
            <input
              id={r.id}
              type="range"
              min={r.min}
              max={r.max}
              step={r.step}
              value={r.value}
              aria-valuetext={r.text}
              onChange={(e) => r.set(Number(e.target.value))}
            />
          </div>
        ))}
      </div>
      <div className="calc-out rise">
        <div aria-live="polite">
          <p className="calc-sum">{euro(month * 12)}</p>
          <p className="calc-what">{c.result}</p>
          <p>{c.line(num(orders), euro(month))}</p>
        </div>
        <p className="calc-note">{c.note}</p>
      </div>
    </div>
  );
}
