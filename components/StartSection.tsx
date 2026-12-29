import { t } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import LeadForm from "./LeadForm";

export default function StartSection({ lang, topic }: { lang: Lang; topic?: string }) {
  const c = t(lang).start;
  return (
    <section id="start" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="cta-box">
          <div>
            <p className="eyebrow star">{c.eyebrow}</p>
            <h2>
              {c.h2a} <em>{c.h2b}</em>
            </h2>
            <p className="lead">{c.lead}</p>
            <p className="mailto">
              {c.mail} <a href={`mailto:${site.email}`}>{lang === "nl" ? "e-mail" : "email"}</a>
            </p>
          </div>
          <LeadForm lang={lang} topic={topic} />
        </div>
      </div>
    </section>
  );
}
