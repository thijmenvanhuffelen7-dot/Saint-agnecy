"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { retention, shopKeys, type ShopKey } from "@/lib/retention";
import Mail from "./Mail";

// Kies een soort webshop en zie dezelfde vijf flows in die stijl.
export default function Mails({ lang }: { lang: Lang }) {
  const c = retention[lang].mails;
  const [shop, setShop] = useState<ShopKey>("koffie");
  return (
    <>
      <div className="r-wrap mails-head">
        <h2 className="rise">{c.h2}</h2>
        <div className="rise">
          <p>{c.lead}</p>
          <div className="pick" role="group" aria-label={c.choose}>
            {shopKeys.map((k) => (
              <button key={k} type="button" aria-pressed={k === shop} onClick={() => setShop(k)}>
                {c.shops[k]}
              </button>
            ))}
          </div>
        </div>
      </div>
      <ol className="mails" tabIndex={0} aria-label={c.scroll}>
        {c.flows.map((f, i) => (
          <li key={f.name} className="rise" style={{ transitionDelay: `${i * 0.07}s` }}>
            <h3>{f.name}</h3>
            <p className="when">{f.when}</p>
            <Mail key={shop} shop={shop} variant={i} from={c.from[shop]} {...c.copy[shop][i]} />
          </li>
        ))}
      </ol>
      <p className="r-wrap mails-note">{c.note}</p>
    </>
  );
}
