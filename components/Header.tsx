import { t } from "@/lib/content";
import { home, servicesPath, type Lang } from "@/lib/i18n";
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
                {c.nav.map((item) => (
                  <li key={item.id}>
                    <a href={anchor(item.id)}>{item.label}</a>
                  </li>
                ))}
                <li>
                  <a href={servicesPath(lang)}>{c.header.allServices}</a>
                </li>
              </ul>
              <a href="#start" className="btn o">
                {c.header.cta}
              </a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
