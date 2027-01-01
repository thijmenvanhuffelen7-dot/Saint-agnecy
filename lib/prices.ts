// Prijzen in euro's, exclusief btw. Pas ze hier aan; de teksten en de rekenhulp nemen ze over.
import type { Lang } from "./i18n";

export const prices = { flows: 750, month: 500, commission: 10, campaigns: 4 };

export const euro = (n: number, lang: Lang) => {
  const s = String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, lang === "nl" ? "." : ",");
  return lang === "nl" ? `€\u00a0${s}` : `€${s}`;
};
