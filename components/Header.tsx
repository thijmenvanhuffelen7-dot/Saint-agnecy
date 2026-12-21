import { t } from "@/lib/content";
import { home, servicePath, servicesPath, type Lang } from "@/lib/i18n";
import { byCat, categories } from "@/lib/services";
import Arrow from "./Arrow";
import LangSwitch from "./LangSwitch";
import Logo from "./Logo";

export default function Header({ lang }: { lang: Lang }) {
  const c = t(lang);
  const h = home(lang);
  const anchor = (id: string) => (h === "/" ? `/#${id}` : `${h}#${id}`);
  return (
    <header className="nav">
      <div className="wrap">
        <a href={h} aria-label={c.header.homeLabel}>
          <Logo />
        </a>
        <nav aria-label={lang === "en" ? "Main menu" : "Hoofdmenu"} className="desk">
          <ul>
            <li className="has-mega">
              <a href={servicesPath(lang)} aria-haspopup="true">
                {c.header.services} <span className="chev" aria-hidden>▾</span>
              </a>
              <div className="mega">
                <div className="mega-grid">
                  {categories.map((cat) => (
                    <div key={cat.key}>
                      <p className="mega-h">{cat[lang].title}</p>
                      <ul>
                        {byCat(cat.key).map((s) => (
                          <li key={s.slug}>
                            <a href={servicePath(lang, s.slug)}>
                              {s[lang].title} <Arrow />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <a href="#start" className="mega-foot">
                  <span>
                    <b>{c.header.megaTitle}</b>
                    <small>{c.header.megaText}</small>
                  </span>
                  <Arrow />
                </a>
              </div>
            </li>
            {c.nav.map((item) => (
              <li key={item.id}>
                <a href={anchor(item.id)}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-right">
          <LangSwitch lang={lang} />
          <a href="#start" className="btn o sm">
            {c.header.cta}
          </a>
          <details className="mob">
            <summary aria-label={c.header.menu}>
              <span />
              <span />
            </summary>
            <div className="mob-panel">
              <p className="mega-h">{c.header.menu}</p>
              <ul className="mob-main">
                <li>
                  <a href={servicesPath(lang)}>{c.header.allServices}</a>
                </li>
                {c.nav.map((item) => (
                  <li key={item.id}>
                    <a href={anchor(item.id)}>{item.label}</a>
                  </li>
                ))}
              </ul>
              {categories.map((cat) => (
                <div key={cat.key}>
                  <p className="mega-h">{cat[lang].title}</p>
                  <ul>
                    {byCat(cat.key).map((s) => (
                      <li key={s.slug}>
                        <a href={servicePath(lang, s.slug)}>{s[lang].title}</a>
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
