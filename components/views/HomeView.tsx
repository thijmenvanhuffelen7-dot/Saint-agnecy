import Mail from "@/components/home/Mail";
import LeadForm from "@/components/LeadForm";
import type { Lang } from "@/lib/i18n";
import { pieces, showWork } from "@/lib/portfolio";
import { retention } from "@/lib/retention";
import { reviews } from "@/lib/reviews";
import { site } from "@/lib/site";

function Title({ parts, as: Tag = "h2" }: { parts: string[]; as?: "h1" | "h2" }) {
  return (
    <Tag className={Tag === "h2" ? "rise" : undefined}>
      {parts[0]} <em>{parts[1]}</em>
    </Tag>
  );
}

// Envelop met een halo: het teken van Saint.
function Envelope() {
  return (
    <svg className="envelope" viewBox="0 0 420 380" aria-hidden>
      <g className="halo">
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
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className="ret">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <section id="top" className="r-hero">
        <div className="wrap">
          <Title as="h1" parts={c.hero.h1} />
          <div className="r-hero-txt">
            <p>
              <strong>{c.hero.bold}</strong>
            </p>
            <p>{c.hero.p1}</p>
            <p>{c.hero.p2}</p>
          </div>
          <div className="r-actions">
            <a href="#start" className="r-btn">
              {c.hero.cta}
            </a>
            <a href={showWork ? "#werk" : "#aanpak"} className="r-link">
              {showWork ? c.hero.work : c.hero.how}
            </a>
          </div>
        </div>
      </section>

      {showWork && (
        <section id="werk" className="r-work">
          <div className="wrap">
            <Title parts={c.work.h2} />
            <p className="r-lead rise">{c.work.lead}</p>
            <ul className="work">
              {pieces.filter((p) => !p[lang].story).map((p) => (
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
          <Title parts={c.why.h2} />
          <p className="r-lead rise">{c.why.lead}</p>
          <ul className="checks rise">
            {c.why.list.map((l) => (
              <li key={l}>
                <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden>
                  <circle cx="10" cy="10" r="10" fill="#fff" />
                  <path d="M6 10.4l2.7 2.6L14 7.6" fill="none" stroke="var(--saint)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {l}
              </li>
            ))}
          </ul>
          <div className="r-card rise">
            <p>{c.why.card}</p>
            <a href="#start" className="r-btn">
              {c.why.cta}
            </a>
          </div>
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
          <div className="how-top">
            <div>
              <Title parts={c.how.h2} />
              <p className="r-lead rise">{c.how.lead}</p>
            </div>
            <Envelope />
          </div>
          <ol className="r-steps rise">
            {c.how.steps.map((s) => (
              <li key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="over" className="r-about">
        <div className="wrap r-two">
          <Title parts={c.about.h2} />
          <div className="rise">
            <p>{c.about.p1}</p>
            <p>{c.about.p2}</p>
          </div>
        </div>
      </section>

      <section id="vragen" className="r-faq">
        <div className="wrap r-two">
          <Title parts={c.faq.h2} />
          <div className="rise">
            {c.faq.items.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="start" className="r-start">
        <div className="wrap r-two">
          <div>
            <Title parts={c.start.h2} />
            <p className="r-lead rise">{c.start.lead}</p>
            <a className="r-link rise" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
          <LeadForm lang={lang} mailTool={{ label: c.start.toolLabel, options: c.start.tools }} />
        </div>
      </section>
    </div>
  );
}
