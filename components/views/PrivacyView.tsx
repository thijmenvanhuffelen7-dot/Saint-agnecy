import StartSection from "@/components/StartSection";
import type { Lang } from "@/lib/i18n";
import { privacy } from "@/lib/privacy";
import { site } from "@/lib/site";

export default function PrivacyView({ lang }: { lang: Lang }) {
  const c = privacy[lang];
  return (
    <>
      <section className="doc">
        <div className="wrap">
          <h1>{c.title}</h1>
          <p className="lead">{c.intro}</p>
          {c.sections.map((s) => (
            <div key={s.h}>
              <h2>{s.h}</h2>
              {s.p?.map((p) => <p key={p}>{p}</p>)}
              {s.list && (
                <ul>
                  {s.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              )}
              {s.contact && (
                <p>
                  <a href={`mailto:${site.email}`}>{s.contact}</a>
                </p>
              )}
            </div>
          ))}
          <p className="doc-date">{c.updated}</p>
        </div>
      </section>
      <StartSection lang={lang} />
    </>
  );
}
