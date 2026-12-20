import { nav } from "@/lib/site";
import Logo from "./Logo";

export default function Header() {
  return (
    <header className="nav">
      <div className="wrap">
        <a href="/#top" aria-label="Saint Agency, naar boven">
          <Logo />
        </a>
        <nav aria-label="Hoofdmenu">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={`/${item.href}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="/#start" className="btn p sm">
          Gratis analyse
        </a>
      </div>
    </header>
  );
}
