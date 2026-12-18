import { nav, site } from "@/lib/site";
import TransitionLink from "./TransitionLink";

export default function Footer() {
  return (
    <footer className="border-t border-bone/10 pt-20 md:pt-28">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="mb-6 text-sm text-bone/50">Mail ons</p>
            <a
              href={`mailto:${site.email}`}
              className="link-line font-display text-[7vw] leading-[0.95] md:text-[3.6vw]"
            >
              {site.email}
            </a>
          </div>
          <div className="grid grid-cols-2 gap-8 text-sm md:col-span-5 md:col-start-8">
            <div>
              <p className="mb-5 text-bone/50">Menu</p>
              <ul className="space-y-3">
                <li><TransitionLink href="/" className="link-line">Home</TransitionLink></li>
                {nav.map((n) => (
                  <li key={n.href}>
                    <TransitionLink href={n.href} className="link-line">{n.label}</TransitionLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-5 text-bone/50">Volg ons</p>
              <ul className="space-y-3">
                <li>
                  <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="link-line">
                    Instagram @{site.instagram}
                  </a>
                </li>
                <li><a href={`mailto:${site.email}`} className="link-line">E-mail</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-24 select-none overflow-hidden pt-[1vw] md:mt-32" aria-hidden>
          <p className="flex items-start whitespace-nowrap font-display text-[14.2vw] leading-[0.8] tracking-[-0.02em] text-bone">
            Saint Agency
            <span className="ml-[0.05em] mt-[-0.04em] h-[0.15em] w-[0.15em] shrink-0 rounded-full bg-saint" />
          </p>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-bone/10 py-6 text-xs text-mute md:flex-row">
          <p>© {new Date().getFullYear()} Saint Agency. Alle rechten voorbehouden.</p>
          <p>Influencer- en PR-bureau, Nederland</p>
        </div>
      </div>
    </footer>
  );
}
