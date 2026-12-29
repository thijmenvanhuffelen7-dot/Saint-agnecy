import Arrow from "@/components/Arrow";
import StartSection from "@/components/StartSection";
import { t } from "@/lib/content";
import { home, servicePath, servicesPath, type Lang } from "@/lib/i18n";
import { allServices, type Service } from "@/lib/services";

export default function ServiceView({ lang, service: s }: { lang: Lang; service: Service }) {
  const all = t(lang);
  const c = all.servicePage;
  const x = s[lang];
  const related = allServices.filter((r) => r.cat === s.cat && r.slug !== s.slug).slice(0, 3);
  const more = related.length < 3 ? allServices.filter((r) => r.cat !== s.cat).slice(0, 3 - related.length) : [];

  return (
    <>
      <section className="svc-hero">
        <div className="wrap">
          <p className="crumbs">
            <a href={home(lang)}>Home</a> / <a href={servicesPath(lang)}>{all.servicesPage.crumbs}</a> /{" "}
            <span>{x.title}</span>
          </p>
          <h1>{x.title}</h1>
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
            <h2 className="rise">{c.getH2}</h2>
            <p className="lead rise">{x.short}</p>
          </div>
          <div className="svc-grid rise">
            <ul className="svc-points">
              {x.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="svc-fit">
              <h3>{c.forWho}</h3>
              <p>{x.fit}</p>
              <a href="#start" className="link" style={{ color: "var(--bg)" }}>
                {c.fitLink} <Arrow />
              </a>
            </div>
          </div>
          <ol className="steps3">
            {all.steps.map((st, i) => (
              <li key={st.title} className="rise" style={{ transitionDelay: `${i * 0.08}s` }}>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="small">{c.related}</h2>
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
