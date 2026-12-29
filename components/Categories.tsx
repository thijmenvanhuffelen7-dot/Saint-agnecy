import { servicePath, type Lang } from "@/lib/i18n";
import { byCat, categories } from "@/lib/services";
import Arrow from "./Arrow";

export default function Categories({ lang }: { lang: Lang }) {
  return (
    <div className="cats">
      {categories.map((c, i) => (
        <article key={c.key} className="cat rise" style={{ transitionDelay: `${i * 0.06}s` }}>
          <h3>{c[lang].title}</h3>
          <p>{c[lang].line}</p>
          <ul>
            {byCat(c.key).map((s) => (
              <li key={s.slug}>
                <a href={servicePath(lang, s.slug)}>
                  {s[lang].title} <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
