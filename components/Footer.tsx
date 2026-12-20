import { nav, site } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Logo />
            <p className="line">
              Omzet uit klanten <em>die je al hebt.</em>
            </p>
          </div>
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={`/${n.href}`}>{n.label}</a>
              </li>
            ))}
            <li>
              <a href="/#start">Gratis analyse</a>
            </li>
          </ul>
        </div>
        <div className="legal">
          <span>Saint Agency · Nederland</span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span className="samen">
            <a href={site.instagramUrl} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <span>KvK {site.kvk}</span>
            <span>btw {site.btw}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
