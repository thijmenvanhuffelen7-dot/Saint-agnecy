import Calculator from "@/components/home/Calculator";
import Effects from "@/components/home/Effects";
import Inbox from "@/components/home/Inbox";
import Mail from "@/components/home/Mail";
import Services from "@/components/home/Services";
import LeadForm from "@/components/LeadForm";
import type { Lang } from "@/lib/i18n";
import { pieces, showCases, showWork } from "@/lib/portfolio";
import { retention } from "@/lib/retention";
import { reviews } from "@/lib/reviews";

function Title({ parts }: { parts: string[] }) {
  return (
    <h2 className="rise">
      {parts[0]} <span>{parts[1]}</span>
    </h2>
  );
}

export default function HomeView({ lang }: { lang: Lang }) {
  const c = retention[lang];
  return (
    <div className="ret">
      <Effects />
      <section id="top" className="r-hero">
        <div className="stars" aria-hidden />
        <div className="ring" aria-hidden />
        <div className="ring orbit" aria-hidden>
          {Array.from({ length: 9 }, (_, i) => (
            <i key={i} style={{ animationDelay: `${i * -0.05}s` }} />
          ))}
        </div>
        <div className="wrap">
          <div className={showWork ? "win" : "win solo"}>
            <div className="win-bar">
              <b>{c.hero.window}</b>
              <i aria-hidden />
              <i aria-hidden />
              <i aria-hidden />
            </div>
            <div className="win-text">
              <p className="win-row">
                <span>{c.hero.to}</span> {c.hero.toValue}
              </p>
              <h1>
                <span>{c.hero.h1[0]}</span> <span>{c.hero.h1[1]}</span>
              </h1>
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
            {showWork && <Inbox lang={lang} label={c.hero.pick} />}
          </div>
        </div>
      </section>

      {showWork && (
        <section id="werk" className="r-work">
          <div className="wrap r-mid">
            <Title parts={c.work.h2} />
            <p className="r-lead rise">{c.work.lead}</p>
          </div>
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
        </section>
      )}

      <section id="waarom" className="r-why">
        <div className="wrap">
          <div className="r-mid">
            <Title parts={c.why.h2} />
            <p className="r-lead rise">{c.why.lead}</p>
          </div>
          <Services list={c.why.list} v={c.visual} />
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
        <div className="wrap r-two">
          <div className="how-top">
            <Title parts={c.how.h2} />
            <p className="r-lead rise">{c.how.lead}</p>
            <a href="#start" className="r-btn rise">
              {c.hero.cta}
            </a>
          </div>
          <ol className="steps">
            {c.how.steps.map((s) => (
              <li key={s.name} className="rise">
                <h3>{s.name}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="prijzen" className="r-price">
        <div className="wrap">
          <div className="r-mid">
            <Title parts={c.price.h2} />
            <p className="r-lead rise">{c.price.lead}</p>
          </div>
          <ul className="plans">
            {c.price.plans.map((p) => (
              <li key={p.name} className="rise">
                <h3>{p.name}</h3>
                <p className="amount">
                  <strong>{p.amount}</strong> {p.unit && <span>{p.unit}</span>}
                </p>
                <ul>
                  {p.points.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <Calculator lang={lang} c={c.price.calc} />
          <p className="price-cta rise">
            <a href="#start" className="r-btn">
              {c.hero.cta}
            </a>
          </p>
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
          <LeadForm lang={lang} mailTool={{ label: c.start.toolLabel, options: c.start.tools }} />
        </div>
      </section>
    </div>
  );
}
