export type Lang = "nl" | "en";

// Paden per taal. Nederlands is de standaard (geen prefix), Engels staat onder /en.
export const home = (lang: Lang) => (lang === "en" ? "/en" : "/");
export const servicesPath = (lang: Lang) => (lang === "en" ? "/en/services" : "/diensten");
export const privacyPath = (lang: Lang) => (lang === "en" ? "/en/privacy" : "/privacy");

// Diensten hebben een Nederlandse slug als id. Waar de Engelse anders is, staat hij hier.
export const enSlugs: Record<string, string> = {
  "ai-automatisering": "ai-automation",
  "cro-optimalisatie": "conversion-optimization",
  "webshop-bouwen": "store-development",
  "social-media-beheer": "social-media-management",
};
const nlSlugs = Object.fromEntries(Object.entries(enSlugs).map(([nl, en]) => [en, nl]));

// Slug zoals hij in de url staat, voor een taal.
export const urlSlug = (lang: Lang, slug: string) => (lang === "en" ? enSlugs[slug] ?? slug : slug);
// Terug van url-slug naar de (Nederlandse) id.
export const slugId = (lang: Lang, url: string) => (lang === "en" ? nlSlugs[url] ?? url : url);

export const servicePath = (lang: Lang, slug: string) => `${servicesPath(lang)}/${urlSlug(lang, slug)}`;

// Zet een pad om naar hetzelfde pad in de andere taal.
export function switchPath(path: string, to: Lang): string {
  const p = path.replace(/\/$/, "") || "/";
  if (to === "en") {
    if (p === "/") return "/en";
    if (p.startsWith("/diensten/")) return servicePath("en", p.slice("/diensten/".length));
    if (p === "/diensten") return "/en/services";
    if (p === "/privacy") return "/en/privacy";
    return p.startsWith("/en") ? p : "/en";
  }
  if (p === "/en") return "/";
  if (p.startsWith("/en/services/")) return servicePath("nl", slugId("en", p.slice("/en/services/".length)));
  if (p === "/en/services") return "/diensten";
  if (p === "/en/privacy") return "/privacy";
  return p.startsWith("/en") ? "/" : p;
}
