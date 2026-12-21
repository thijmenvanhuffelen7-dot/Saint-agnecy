import { byCat, categories } from "@/lib/services";
import { nav } from "@/lib/site";
import Arrow from "./Arrow";
import Logo from "./Logo";

export default function Header() {
  return (
    <header className="nav">
      <div className="wrap">
        <a href="/" aria-label="Saint Agency, naar home">
          <Logo />
        </a>
        <nav aria-label="Hoofdmenu" className="desk">
          <ul>
            <li className="has-mega">
              <a href="/diensten" aria-haspopup="true">
                Diensten <span className="chev" aria-hidden>▾</span>
              </a>
              <div className="mega">
                <div className="mega-grid">
                  {categories.map((c) => (
                    <div key={c.key}>
                      <p className="mega-h">{c.title}</p>
                      <ul>
                        {byCat(c.key).map((s) => (
                          <li key={s.slug}>
                            <a href={`/diensten/${s.slug}`}>
                              {s.title} <Arrow />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <a href="/#start" className="mega-foot">
                  <span>
                    <b>Weet je niet waar de grootste kans ligt?</b>
                    <small>Vraag een gratis analyse aan, dan kijken we mee.</small>
                  </span>
                  <Arrow />
                </a>
              </div>
            </li>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={`/${item.href}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-right">
          <a href="/#start" className="btn o sm">
            Gratis analyse
          </a>
          <details className="mob">
            <summary aria-label="Menu">
              <span />
              <span />
            </summary>
            <div className="mob-panel">
              <p className="mega-h">Menu</p>
              <ul className="mob-main">
                <li><a href="/diensten">Alle diensten</a></li>
                {nav.map((item) => (
                  <li key={item.href}>
                    <a href={`/${item.href}`}>{item.label}</a>
                  </li>
                ))}
              </ul>
              {categories.map((c) => (
                <div key={c.key}>
                  <p className="mega-h">{c.title}</p>
                  <ul>
                    {byCat(c.key).map((s) => (
                      <li key={s.slug}>
                        <a href={`/diensten/${s.slug}`}>{s.title}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
