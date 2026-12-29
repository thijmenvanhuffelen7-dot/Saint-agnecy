"use client";

import { useRef } from "react";
import type { Lang } from "@/lib/i18n";
import type { Piece } from "@/lib/portfolio";
import { retention } from "@/lib/retention";

// Bovenkant van een mail. Een klik opent de hele mail.
export default function Mail({ piece, lang }: { piece: Piece; lang: Lang }) {
  const c = retention[lang].work;
  const x = piece[lang];
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  const id = `mail-${piece.file}`;
  const img = (alt: string) => <img className="mail-img" src={`/werk/${piece.file}.webp`} width={piece.w} height={piece.h} alt={alt} loading="lazy" />;

  return (
    <>
      <button type="button" className="mail-open" aria-label={`${c.open}: ${x.type}, ${x.shop}`} onClick={() => ref.current?.showModal()}>
        <span className="mail-crop">{img("")}</span>
      </button>
      <dialog ref={ref} className="work-dialog" aria-labelledby={id} onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="work-open">
          <div className="work-info">
            <h3 id={id}>{x.type}</h3>
            <p>{x.shop}</p>
            <p className="work-why">{x.why}</p>
            <a href="#start" className="r-btn" onClick={close}>
              {c.cta}
            </a>
          </div>
          {img(`${x.type}, ${x.shop}`)}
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
