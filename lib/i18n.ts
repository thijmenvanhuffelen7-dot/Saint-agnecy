export type Lang = "nl" | "en";

// Paden per taal. Nederlands is de standaard (geen prefix), Engels staat onder /en.
export const home = (lang: Lang) => (lang === "en" ? "/en" : "/");
export const servicesPath = (lang: Lang) => (lang === "en" ? "/en/services" : "/diensten");
export const servicePath = (lang: Lang, slug: string) => `${servicesPath(lang)}/${slug}`;

// Zet een pad om naar hetzelfde pad in de andere taal.
export function switchPath(path: string, to: Lang): string {
  const p = path.replace(/\/$/, "") || "/";
  if (to === "en") {
    if (p === "/") return "/en";
    if (p.startsWith("/diensten")) return "/en/services" + p.slice("/diensten".length);
    return p.startsWith("/en") ? p : "/en";
  }
  if (p === "/en") return "/";
  if (p.startsWith("/en/services")) return "/diensten" + p.slice("/en/services".length);
  return p.startsWith("/en") ? "/" : p;
}
