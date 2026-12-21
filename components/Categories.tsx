import { byCat, categories } from "@/lib/services";
import Arrow from "./Arrow";

export default function Categories() {
  return (
    <div className="cats">
      {categories.map((c, i) => (
        <article key={c.key} className="cat rise" style={{ transitionDelay: `${i * 0.06}s` }}>
          <span className="ico" aria-hidden>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d={c.icon} />
            </svg>
          </span>
          <h3>{c.title}</h3>
          <p>{c.line}</p>
          <ul>
            {byCat(c.key).map((s) => (
              <li key={s.slug}>
                <a href={`/diensten/${s.slug}`}>
                  {s.title} <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
