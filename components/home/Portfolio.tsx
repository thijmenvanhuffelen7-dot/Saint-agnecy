"use client";

import { useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { pieces, type Piece } from "@/lib/portfolio";
import { retention } from "@/lib/retention";
import Mail from "./Mail";

// Raster met mails. Een klik opent de hele mail met uitleg.
export default function Portfolio({ lang }: { lang: Lang }) {
  const c = retention[lang].work;
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDialogElement>(null);
  const p = pieces[i];
  const x = p[lang];
  const close = () => ref.current?.close();
  const label = (q: Piece) => (q.image ? q[lang].client : `${c.concept}, ${q[lang].client.toLowerCase()}`);

  return (
    <>
      <ul className="work">
        {pieces.map((piece, k) => (
          <li key={piece.id} className="rise">
            <button
              type="button"
              aria-label={`${c.open}: ${piece[lang].type}, ${piece[lang].client}`}
              onClick={() => {
                setI(k);
                ref.current?.showModal();
              }}
            >
              <span className="work-crop" aria-hidden>
                <Mail piece={piece} lang={lang} />
              </span>
            </button>
            <h3>{piece[lang].type}</h3>
            <p>{label(piece)}</p>
          </li>
        ))}
      </ul>
      <dialog ref={ref} className="work-dialog" aria-labelledby="werk-titel" onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="work-open">
          <div className="work-info">
            <h3 id="werk-titel">{x.type}</h3>
            <p>{label(p)}</p>
            <dl>
              <dt>{c.subject}</dt>
              <dd>{x.subject}</dd>
              <dt>{c.why}</dt>
              <dd>{x.why}</dd>
            </dl>
            <a href="#start" className="r-btn" onClick={close}>
              {c.cta}
            </a>
          </div>
          <Mail piece={p} lang={lang} />
        </div>
        <button type="button" className="work-x" onClick={close} aria-label={c.close}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
            <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </dialog>
    </>
  );
}
