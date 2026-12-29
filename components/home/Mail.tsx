import type { ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
import type { Art, Piece } from "@/lib/portfolio";

// Eenvoudige tekeningen in de kleuren van het bedachte merk (--c1 vlak, --c2 detail, --c3 licht).
const drawings: Record<Art, ReactNode> = {
  zak: (
    <>
      <path d="M62 30h76l8 20v124a8 8 0 0 1-8 8H62a8 8 0 0 1-8-8V50z" fill="var(--c1)" />
      <path d="M62 30h76l8 20H54z" fill="var(--c2)" />
      <rect x="70" y="76" width="60" height="66" fill="var(--c3)" />
      <ellipse cx="100" cy="109" rx="13" ry="20" fill="var(--c1)" transform="rotate(28 100 109)" />
      <path d="M92 92c13 8-1 20 16 34" stroke="var(--c3)" strokeWidth="4" fill="none" />
    </>
  ),
  kop: (
    <>
      <path d="M144 94h12a20 20 0 0 1 0 40h-17" fill="none" stroke="var(--c3)" strokeWidth="11" />
      <path d="M46 78h100l-9 74a18 18 0 0 1-18 16H73a18 18 0 0 1-18-16z" fill="var(--c3)" />
      <ellipse cx="96" cy="79" rx="50" ry="11" fill="#3a2115" />
      <rect x="30" y="172" width="132" height="10" rx="5" fill="var(--c1)" />
      <path d="M80 56c-10-12 10-18 0-32M108 56c-10-12 10-18 0-32" stroke="var(--c3)" strokeWidth="5" fill="none" strokeLinecap="round" />
    </>
  ),
  bonen: (
    <>
      {[
        [58, 72, 20],
        [118, 58, -30],
        [100, 124, 60],
        [154, 122, 10],
        [46, 144, -20],
      ].map(([x, y, r]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
          <ellipse rx="19" ry="28" fill="var(--c1)" />
          <path d="M-4-26c12 14-8 36 5 52" stroke="var(--c3)" strokeWidth="4" fill="none" />
        </g>
      ))}
    </>
  ),
  serum: (
    <>
      <rect x="66" y="84" width="68" height="98" rx="11" fill="var(--c1)" />
      <rect x="76" y="110" width="48" height="46" fill="var(--c3)" />
      <rect x="82" y="62" width="36" height="24" rx="3" fill="var(--c2)" />
      <path d="M89 62V38a11 11 0 0 1 22 0v24z" fill="var(--c1)" />
      <path d="M84 126h32M84 136h20" stroke="var(--c1)" strokeWidth="3" />
    </>
  ),
  set: (
    <>
      <rect x="34" y="84" width="58" height="98" rx="11" fill="var(--c1)" />
      <rect x="42" y="112" width="42" height="42" fill="var(--c3)" />
      <path d="M53 84V46a10 10 0 0 1 20 0v38z" fill="var(--c2)" />
      <rect x="102" y="124" width="66" height="58" rx="9" fill="var(--c3)" />
      <rect x="102" y="108" width="66" height="22" rx="5" fill="var(--c1)" />
    </>
  ),
  trui: (
    <>
      <path d="M72 36c12 12 44 12 56 0l32 15 32 104-30 11-17-49v63H55v-63l-17 49-30-11L40 51z" fill="var(--c1)" />
      <path d="M72 36c12 12 44 12 56 0l8 5c-14 22-58 22-72 0z" fill="var(--c2)" />
      <path d="M55 106h90M55 122h90" stroke="var(--c2)" strokeWidth="7" />
      <rect x="55" y="168" width="90" height="12" fill="var(--c2)" />
    </>
  ),
  broek: (
    <>
      <path d="M56 26h88l12 156h-43l-13-98-13 98H44z" fill="var(--c1)" />
      <path d="M56 26h88l1 16H55z" fill="var(--c2)" />
    </>
  ),
  stapel: (
    <>
      <rect x="34" y="138" width="132" height="42" rx="14" fill="var(--c1)" />
      <rect x="40" y="98" width="120" height="42" rx="14" fill="var(--c2)" />
      <rect x="36" y="58" width="128" height="42" rx="14" fill="var(--c3)" />
      <path d="M50 159h100M56 119h88M52 79h96" stroke="rgba(0,0,0,.18)" strokeWidth="3" />
    </>
  ),
};

const Drawing = ({ art }: { art: Art }) => (
  <svg viewBox="0 0 200 200" aria-hidden>
    {drawings[art]}
  </svg>
);

export default function Mail({ piece, lang }: { piece: Piece; lang: Lang }) {
  const x = piece[lang];
  if (piece.image) return <img className="pmail-img" src={piece.image} alt={`${x.type}, ${x.client}`} loading="lazy" />;
  const b = x.block;
  return (
    <div className="pmail-box">
      <div className={`pmail ${piece.brand} ${piece.tone}`}>
        <p className="pm-mark">{x.mark}</p>
        <div className="pm-hero">
          <Drawing art={piece.art} />
        </div>
        <div className="pm-main">
          <p className="pm-title">{x.title}</p>
          <p>{x.body}</p>
          <span className="pm-btn">{x.btn}</span>
        </div>
        <div className={`pm-block ${b.kind}`}>
          {b.kind === "steps" && (
            <ol>
              {b.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ol>
          )}
          {b.kind === "products" &&
            b.items.map(([art, name]) => (
              <div key={name}>
                <Drawing art={art} />
                <p>{name}</p>
              </div>
            ))}
          {b.kind === "line" && (
            <>
              <Drawing art={b.art} />
              <p>
                <b>{b.name}</b>
                {b.detail}
              </p>
            </>
          )}
        </div>
        <p className="pm-close">{x.close}</p>
      </div>
    </div>
  );
}
