import Image from "next/image";
import Mail from "@/components/home/Mail";
import LeadForm from "@/components/LeadForm";
import type { CSSProperties } from "react";
import type { Lang } from "@/lib/i18n";
import { pieces, showWork } from "@/lib/portfolio";
import { retention } from "@/lib/retention";
import { reviews } from "@/lib/reviews";

function Title({ parts, as: Tag = "h2" }: { parts: string[]; as?: "h1" | "h2" }) {
  return (
    <Tag className={Tag === "h2" ? "rise" : undefined}>
      {parts[0]} <em>{parts[1]}</em>
    </Tag>
  );
}

// De halo van Saint: een ring die boven iets zweeft.
function Halo({ className = "" }: { className?: string }) {
  return (
    <svg className={`halo ${className}`} viewBox="0 0 200 72" aria-hidden>
      <ellipse cx="100" cy="36" rx="86" ry="22" fill="none" stroke="currentColor" strokeWidth="13" transform="rotate(-7 100 36)" />
    </svg>
  );
}

// Beelden in de opening. x, y en w zeggen waar de halo boven het product hangt (procenten van de foto).
const shots = [
  { file: "koffie", x: 53, y: 37, w: 38 },
  { file: "trui", x: 50, y: 14, w: 34 },
  { file: "serum", x: 49, y: 22, w: 30 },
  { file: "truien", x: 50, y: 30, w: 44 },
];

// Envelop met een halo: het teken van Saint.
function Envelope() {
  return (
    <svg className="envelope" viewBox="0 0 420 380" aria-hidden>
      <g className="float">
        <ellipse cx="214" cy="54" rx="92" ry="27" fill="none" stroke="var(--saint)" strokeWidth="15" transform="rotate(-9 214 54)" />
      </g>
      <g transform="rotate(-4 210 240)">
        <rect x="40" y="128" width="340" height="222" rx="8" fill="#e4e0d5" />
        <path d="M40 342l128-112h84l128 112a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8z" fill="#efece3" />
        <path d="M44 130h332L222 262a19 19 0 0 1-24 0z" fill="#faf8f2" />
        <circle cx="210" cy="252" r="33" fill="var(--saint)" />
        <text x="210" y="266" textAnchor="middle" fill="#fff" fontSize="40" fontWeight="800" fontFamily="var(--font-archivo)">
          S
        </text>
      </g>
    </svg>
  );
}

export default function HomeView({ lang }: { lang: Lang }) {
  const c = retention[lang];
  return (
    <div className="ret">
      <section id="top" className="r-hero">
        <div className="wrap">
          <Title as="h1" parts={c.hero.h1} />
          <div className="r-intro">
            <p>{c.hero.p}</p>
            <div className="r-actions">
              <a href="#start" className="r-btn">
                {c.hero.cta}
              </a>
              <a href={showWork ? "#werk" : "#aanpak"} className="r-link">
                {showWork ? c.hero.work : c.hero.how}
              </a>
            </div>
          </div>
          <div className="shots">
            {shots.map((s, i) => (
              <div key={s.file} className="shot" style={{ "--x": `${s.x}%`, "--y": `${s.y}%`, "--w": `${s.w}%`, "--i": i } as CSSProperties}>
                <div className="shot-img">
                  <Image src={`/beeld/${s.file}.webp`} alt={c.hero.alts[i]} width={900} height={1200} sizes="(max-width: 640px) 50vw, 310px" priority />
                </div>
                <Halo />
              </div>
            ))}
          </div>
        </div>
      </section>

      {showWork && (
        <section id="werk" className="r-work">
          <div className="wrap">
            <Title parts={c.work.h2} />
            <p className="r-lead rise">{c.work.lead}</p>
            <ul className="work">
              {pieces
                .filter((p) => !p[lang].story)
                .map((p) => (
                  <li key={p.file} className="rise">
                    <Mail piece={p} lang={lang} />
                    <h3>{p[lang].type}</h3>
                    <p>{p[lang].shop}</p>
                  </li>
                ))}
            </ul>
          </div>
        </section>
      )}

      <section id="waarom" className="r-why">
        <div className="wrap">
          <div className="why-top">
            <Title parts={c.why.h2} />
            <p className="r-lead rise">{c.why.lead}</p>
          </div>
          <ul className="wishes">
            {c.why.list.map((l, i) => (
              <li key={l} className="rise" style={{ transitionDelay: `${(i % 3) * 0.08}s` }}>
                <label>
                  <input type="checkbox" name="wensen" value={l} form="analyse" />
                  <Halo />
                  <span>{l}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {showWork && (
        <section id="cases" className="r-cases">
          <div className="wrap">
            <Title parts={c.cases.h2} />
            <p className="r-lead rise">{c.cases.lead}</p>
            {pieces.map((p) => {
              const x = p[lang];
              if (!x.story) return null;
              return (
                <article key={p.file} className="case rise">
                  <Mail piece={p} lang={lang} />
                  <div>
                    <h3>
                      {x.story.title[0]} <em>{x.story.title[1]}</em>
                    </h3>
                    <p className="case-kind">
                      {x.type}, {x.shop.toLowerCase()}
                    </p>
                    <h4>{c.cases.goal}</h4>
                    <p>{x.story.goal}</p>
                    <h4>{c.cases.choices}</h4>
                    <ul>
                      {x.story.choices.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {reviews.length > 0 && (
        <section id="reviews" className="r-reviews">
          <div className="wrap">
            <Title parts={c.reviews.h2} />
            <div className="reviews">
              {reviews.map((r) => (
                <figure key={r.name + r.shop} className="rise">
                  <blockquote>{r.quote[lang]}</blockquote>
                  <figcaption>
                    <b>{r.name}</b> {r.shop}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="aanpak" className="r-how">
        <div className="wrap">
          <Title parts={c.how.h2} />
          <ol className="stairs">
            {c.how.steps.map((s, i) => (
              <li key={s.name} className="rise" style={{ "--i": i, transitionDelay: `${i * 0.12}s` } as CSSProperties}>
                <h3>{s.name}</h3>
                <p>{s.body}</p>
                {i === c.how.steps.length - 1 && <Halo />}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="start" className="r-start">
        <div className="wrap r-two">
          <div>
            <Title parts={c.start.h2} />
            <p className="r-lead rise">{c.start.lead}</p>
            <Envelope />
          </div>
          <LeadForm lang={lang} mailTool={{ label: c.start.toolLabel, options: c.start.tools, wishLabel: c.start.wishLabel }} />
        </div>
      </section>
    </div>
  );
}
