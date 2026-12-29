import Carousel from "@/components/home/Carousel";
import Mail from "@/components/home/Mail";
import LeadForm from "@/components/LeadForm";
import type { CSSProperties } from "react";
import type { Lang } from "@/lib/i18n";
import { pieces, showCases, showWork } from "@/lib/portfolio";
import { retention } from "@/lib/retention";
import { reviews } from "@/lib/reviews";

function Title({ parts, as: Tag = "h2" }: { parts: string[]; as?: "h1" | "h2" }) {
  return (
    <Tag className={Tag === "h2" ? "rise" : undefined}>
      {parts[0]} <span>{parts[1]}</span>
    </Tag>
  );
}

// De halo van Saint: een ring die boven iets zweeft.
function Halo() {
  return (
    <svg className="halo" viewBox="0 0 200 72" aria-hidden>
      <ellipse cx="100" cy="36" rx="86" ry="22" fill="none" stroke="currentColor" strokeWidth="13" transform="rotate(-7 100 36)" />
    </svg>
  );
}

export default function HomeView({ lang }: { lang: Lang }) {
  const c = retention[lang];
  return (
    <div className="ret">
      <section id="top" className="r-hero">
        <div className="wrap">
          <div>
            <Title as="h1" parts={c.hero.h1} />
            <p className="r-lead">{c.hero.p}</p>
            <div className="r-actions">
              <a href="#start" className="r-btn">
                {c.hero.cta}
              </a>
              <a href={showWork ? "#werk" : "#aanpak"} className="r-link">
                {showWork ? c.hero.work : c.hero.how}
              </a>
            </div>
          </div>
          {showWork && (
            <div className="reel" aria-hidden>
              {[0, 1].map((col) => {
                const set = pieces.filter((_, i) => i % 2 === col);
                return (
                  <div key={col} className="reel-col">
                    {[...set, ...set].map((p, i) => (
                      <img key={i} src={`/werk/${p.file}.webp`} width={p.w} height={p.h} alt="" />
                    ))}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {showWork && (
        <section id="werk" className="r-work">
          <Carousel
            prev={c.work.prev}
            next={c.work.next}
            head={
              <>
                <Title parts={c.work.h2} />
                <p className="r-lead rise">{c.work.lead}</p>
              </>
            }
          >
            {pieces
              .filter((p) => !p[lang].story)
              .map((p) => (
                <li key={p.file} className="rise">
                  <Mail piece={p} lang={lang} />
                  <h3>{p[lang].type}</h3>
                  <p>{p[lang].shop}</p>
                </li>
              ))}
          </Carousel>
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
              <li key={l.name} className="rise" style={{ transitionDelay: `${(i % 3) * 0.08}s` }}>
                <label>
                  <input type="checkbox" name="wensen" value={l.name} form="analyse" aria-label={l.name} />
                  <Halo />
                  <strong>{l.name}</strong>
                  <span>{l.body}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {showCases && (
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
                      {x.story.title[0]} {x.story.title[1]}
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
            <div className="faq rise">
              {c.start.faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <LeadForm lang={lang} mailTool={{ label: c.start.toolLabel, options: c.start.tools, wishLabel: c.start.wishLabel }} />
        </div>
      </section>
    </div>
  );
}
