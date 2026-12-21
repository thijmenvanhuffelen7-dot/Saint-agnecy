import Arrow from "@/components/Arrow";
import StartSection from "@/components/StartSection";
import { t } from "@/lib/content";
import { home, servicePath, servicesPath, type Lang } from "@/lib/i18n";
import { allServices, catText, type Service } from "@/lib/services";

export default function ServiceView({ lang, service: s }: { lang: Lang; service: Service }) {
  const all = t(lang);
  const c = all.servicePage;
  const x = s[lang];
  const related = allServices.filter((r) => r.cat === s.cat && r.slug !== s.slug).slice(0, 3);
  const more = related.length < 3 ? allServices.filter((r) => r.cat !== s.cat).slice(0, 3 - related.length) : [];

  // Laatste woord(en) van de titel blauw, zoals de andere koppen
  const words = x.title.split(" ");
  const tail = words.length > 2 ? words.splice(-2).join(" ") : words.splice(-1).join(" ");

  return (
    <>
      <section className="svc-hero">
        <div className="orbs" aria-hidden>
          <span className="a" />
          <span className="b" />
        </div>
        <div className="wrap">
          <p className="crumbs">
            <a href={home(lang)}>Home</a> / <a href={servicesPath(lang)}>{all.servicesPage.crumbs}</a> /{" "}
            <span>{x.title}</span>
          </p>
          <p className="eyebrow star">{catText(s.cat, lang).title}</p>
          <h1>
            {words.join(" ")} <span className="grad">{tail}</span>
          </h1>
          <p className="lead">{x.intro}</p>
          <div className="hero-cta">
            <a href="#start" className="btn o lg">
              {c.cta}
              <Arrow />
            </a>
            <a href="#wat-je-krijgt" className="link">
              {c.secondary} <Arrow dir="s" />
            </a>
          </div>
        </div>
      </section>

      <section id="wat-je-krijgt" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">{c.getEyebrow}</p>
              <h2 className="rise">
                {c.getH2a} <span className="grad">{c.getH2b}</span>
              </h2>
            </div>
            <p className="lead rise">{x.short}</p>
          </div>
          <div className="svc-grid rise">
            <ul className="svc-points">
              {x.points.map((p, i) => (
                <li key={p}>
                  <b>0{i + 1}</b>
                  {p}
                </li>
              ))}
            </ul>
            <div className="svc-fit">
              <small>{c.forWho}</small>
              <p>{x.fit}</p>
              <a href="#start" className="link" style={{ color: "var(--bg)" }}>
                {c.fitLink} <Arrow />
              </a>
            </div>
          </div>
          <ol className="steps3">
            {all.steps.map((st, i) => (
              <li key={st.kicker} className="rise" style={{ transitionDelay: `${i * 0.08}s` }}>
                <small>{st.kicker}</small>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="eyebrow">{c.related}</p>
          <div className="related">
            {[...related, ...more].map((r) => (
              <a key={r.slug} href={servicePath(lang, r.slug)}>
                <span>
                  {r[lang].title} <Arrow />
                </span>
                <p>{r[lang].short}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <StartSection lang={lang} topic={x.title} />
    </>
  );
}
