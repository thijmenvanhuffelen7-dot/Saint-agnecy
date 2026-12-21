import { nav, services, site } from "@/lib/site";
import Arrow from "./Arrow";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Logo />
            <p className="tag">E-mailmarketing voor webshops.</p>
            <a href="/#start" className="link">
              Gratis analyse aanvragen <Arrow />
            </a>
          </div>
          <div>
            <h5>Saint Agency</h5>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={`/${n.href}`}>{n.label}</a>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <a href={site.instagramUrl} target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5>Wat we doen</h5>
            <ul>
              {services.map((s) => (
                <li key={s.title}>
                  <a href="/#wat-we-doen">{s.title}</a>
                </li>
              ))}
              <li>
                <a href="/#wat-we-doen">Campagnes en nieuwsbrieven</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <p>© {new Date().getFullYear()} Saint Agency. Meer uit je lijst.</p>
          <p>
            <span>KvK {site.kvk}</span>
            <span>btw {site.btw}</span>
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
