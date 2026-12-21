import Arrow from "@/components/Arrow";
import Brands from "@/components/Brands";
import Categories from "@/components/Categories";
import Faq from "@/components/Faq";
import Journey from "@/components/Journey";
import StartSection from "@/components/StartSection";
import { t } from "@/lib/content";
import { servicesPath, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";

const icons = [
  <svg key="a" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>,
  <svg key="b" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 4h2l2.4 11h11L21 8H6.2" />
    <circle cx="9" cy="19.5" r="1.3" />
    <circle cx="17" cy="19.5" r="1.3" />
  </svg>,
  <svg key="c" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
    <path d="M3.5 7l8.5 6 8.5-6" />
  </svg>,
];

export default function HomeView({ lang }: { lang: Lang }) {
  const all = t(lang);
  const c = all.home;
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: all.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      {/* ---------- Hero ---------- */}
      <section id="top" className="hero">
        <div className="orbs" aria-hidden>
          <span className="a" />
          <span className="b" />
          <span className="c" />
        </div>
        <div className="gridlines" aria-hidden />
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow star">{c.eyebrow}</p>
            <h1>
              {c.h1a} <span className="grad">{c.h1b}</span>
            </h1>
            <p className="lead">{c.lead}</p>
            <div className="hero-cta">
              <a href="#start" className="btn o lg">
                {c.cta}
                <Arrow />
              </a>
              <a href="#diensten" className="link">
                {c.ctaSecondary} <Arrow dir="s" />
              </a>
            </div>
            <p className="chip">
              <i aria-hidden /> {c.chip}
            </p>
          </div>

          <div className="stage" aria-hidden>
            <div className="ring" />
            <div className="meta">
              <span>{c.stageMeta}</span>
              <span>01 — 03 ↗</span>
            </div>
            <div className="phone">
              <div className="mail">
                <div className="top">
                  {c.mailFrom}
                  <b>{c.mailSubject}</b>
                </div>
                <div className="img">
                  <span>{c.mailHero}</span>
                </div>
                <div className="txt">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="prods">
                  <div />
                  <div />
                </div>
                <div className="mbtn">{c.mailButton}</div>
              </div>
            </div>
            {c.cards.map(([small, text], i) => (
              <div key={small} className={`gcard c${i + 1}`}>
                <span className="ic">{icons[i]}</span>
                <span>
                  <small>{small}</small>
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
        <p className="scroll-hint">{c.scroll}</p>
      </section>

      {/* ---------- Ecosysteem ---------- */}
      <div className="eco">
        <div className="wrap">
          <p>{c.eco}</p>
          <Brands />
        </div>
      </div>

      {/* ---------- Diensten ---------- */}
      <section id="diensten">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">{c.servicesEyebrow}</p>
              <h2 className="rise">
                {c.servicesH2a} <span className="grad">{c.servicesH2b}</span>
              </h2>
            </div>
            <p className="lead rise">{c.servicesLead}</p>
          </div>
          <Categories lang={lang} />
          <div className="rise" style={{ marginTop: 40 }}>
            <a href={servicesPath(lang)} className="link">
              {c.servicesAll} <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Klantreis ---------- */}
      <section id="klantreis" style={{ background: "var(--bg-2)" }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">{c.journeyEyebrow}</p>
              <h2 className="rise">
                {c.journeyH2a} <span className="grad">{c.journeyH2b}</span>
              </h2>
            </div>
            <p className="lead rise">{c.journeyLead}</p>
          </div>
          <div className="rise">
            <Journey lang={lang} />
          </div>
        </div>
      </section>

      {/* ---------- Marquee ---------- */}
      <div className="marquee" aria-hidden>
        <div className="track">
          {[0, 1, 2, 3].flatMap((k) => c.marquee.map((m) => <span key={`${k}${m}`}>{m}</span>))}
        </div>
      </div>

      {/* ---------- Over ons + aanpak ---------- */}
      <section id="over">
        <div className="wrap">
          <div className="about">
            <div>
              <p className="eyebrow">{c.aboutEyebrow}</p>
              <h2 className="rise">
                {c.aboutH2a} <span className="grad">{c.aboutH2b}</span>
              </h2>
              <p className="lead rise" style={{ marginTop: 26 }}>
                {c.aboutP1}
              </p>
              <p className="lead rise">{c.aboutP2}</p>
            </div>
            <ul className="pills rise">
              {c.pills.map((p, i) => (
                <li key={p}>
                  <b>0{i + 1}</b> {p}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ marginTop: 120 }}>
            <p className="eyebrow">{c.approachEyebrow}</p>
            <h2 className="rise">
              {c.approachH2a} <span className="grad">{c.approachH2b}</span>
            </h2>
            <ol className="steps3">
              {all.steps.map((s, i) => (
                <li key={s.kicker} className="rise" style={{ transitionDelay: `${i * 0.08}s` }}>
                  <small>{s.kicker}</small>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- Past het? ---------- */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="fit rise">
            <div>
              <p className="eyebrow">{c.fitEyebrow}</p>
              <h2>
                {c.fitH2a} <span className="grad">{c.fitH2b}</span>
              </h2>
              <p className="lead">{c.fitLead}</p>
              <a href="#start" className="btn o">
                {c.fitCta}
                <Arrow />
              </a>
            </div>
            <ol>
              {all.fit.map((f, i) => (
                <li key={f.title}>
                  <b>0{i + 1}</b>
                  <div>
                    <h4>{f.title}</h4>
                    <p>{f.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- Vragen ---------- */}
      <section id="vragen" style={{ paddingTop: 0 }}>
        <div className="wrap faq-wrap">
          <div>
            <p className="eyebrow">{c.faqEyebrow}</p>
            <h2 className="rise">
              {c.faqH2a} <span className="grad">{c.faqH2b}</span>
            </h2>
            <p className="lead rise" style={{ marginTop: 22 }}>
              {c.faqLead}{" "}
              <a href={`mailto:${site.email}`} style={{ color: "var(--blue)" }}>
                {site.email}
              </a>
              .
            </p>
          </div>
          <div className="rise">
            <Faq items={all.faqs} />
          </div>
        </div>
      </section>

      <StartSection lang={lang} />
    </>
  );
}
