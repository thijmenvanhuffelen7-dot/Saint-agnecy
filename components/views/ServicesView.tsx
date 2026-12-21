import Arrow from "@/components/Arrow";
import Categories from "@/components/Categories";
import StartSection from "@/components/StartSection";
import { t } from "@/lib/content";
import { home, type Lang } from "@/lib/i18n";

export default function ServicesView({ lang }: { lang: Lang }) {
  const c = t(lang).servicesPage;
  return (
    <>
      <section className="svc-hero">
        <div className="orbs" aria-hidden>
          <span className="a" />
          <span className="b" />
        </div>
        <div className="wrap">
          <p className="crumbs">
            <a href={home(lang)}>Home</a> / <span>{c.crumbs}</span>
          </p>
          <p className="eyebrow star">{c.eyebrow}</p>
          <h1>
            {c.h1a} <span className="grad">{c.h1b}</span>
          </h1>
          <p className="lead">{c.lead}</p>
          <a href="#start" className="btn o lg">
            {c.cta}
            <Arrow />
          </a>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Categories lang={lang} />
        </div>
      </section>
      <StartSection lang={lang} />
    </>
  );
}
