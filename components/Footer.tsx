import { t } from "@/lib/content";
import { home, privacyPath, servicesPath, type Lang } from "@/lib/i18n";
import { privacy } from "@/lib/privacy";
import { site } from "@/lib/site";
import Arrow from "./Arrow";
import Logo from "./Logo";

export default function Footer({ lang }: { lang: Lang }) {
  const c = t(lang);
  const h = home(lang);
  const anchor = (id: string) => (h === "/" ? `/#${id}` : `${h}#${id}`);
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Logo />
            <p className="tag">{c.footer.tag}</p>
            <a href="#start" className="link">
              {c.footer.cta} <Arrow />
            </a>
          </div>
          <div>
            <h5>Saint Agency</h5>
            <ul>
              {c.nav.map((n) => (
                <li key={n.id}>
                  <a href={anchor(n.id)}>{n.label}</a>
                </li>
              ))}
              <li>
                <a href={servicesPath(lang)}>{c.header.allServices}</a>
              </li>
            </ul>
          </div>
          <div>
            <h5>Contact</h5>
            <ul>
              <li>
                <a href={`mailto:${site.email}`}>{lang === "nl" ? "E-mail" : "Email"}</a>
              </li>
              <li>
                <a href={site.instagramUrl} target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href={lang === "en" ? "/" : "/en"} hrefLang={lang === "en" ? "nl" : "en"}>
                  {lang === "en" ? "Nederlands" : "English"}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <p>
            © {new Date().getFullYear()} Saint Agency. {c.footer.rights}
          </p>
          <p>
            <span>
              <a href={privacyPath(lang)}>{privacy[lang].title}</a>
            </span>
            <span>KvK {site.kvk}</span>
            <span>
              {c.footer.vat} {site.btw}
            </span>
          </p>
        </div>
      </div>
      <div className="wrap">
        <p className="huge" aria-hidden>
          Saint Agency
          <i />
        </p>
      </div>
    </footer>
  );
}
