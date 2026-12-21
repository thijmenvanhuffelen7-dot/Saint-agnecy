import { t } from "@/lib/content";
import { home, type Lang } from "@/lib/i18n";

export default function NotFoundView({ lang }: { lang: Lang }) {
  const c = t(lang).notFound;
  return (
    <section className="hero" style={{ minHeight: "70svh" }}>
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1>
          {c.h1a} <span className="grad">{c.h1b}</span>
        </h1>
        <div style={{ marginTop: 40 }}>
          <a href={home(lang)} className="btn o">
            {c.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
