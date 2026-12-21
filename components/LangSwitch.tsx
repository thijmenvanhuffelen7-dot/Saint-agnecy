"use client";

import { usePathname } from "next/navigation";
import { switchPath, type Lang } from "@/lib/i18n";

// NL / EN-knop. Linkt naar dezelfde pagina in de andere taal.
export default function LangSwitch({ lang }: { lang: Lang }) {
  const path = usePathname() || "/";
  return (
    <span className="lang" aria-label={lang === "en" ? "Language" : "Taal"}>
      <a href={switchPath(path, "nl")} hrefLang="nl" lang="nl" aria-current={lang === "nl" ? "true" : undefined}>
        NL
      </a>
      <a href={switchPath(path, "en")} hrefLang="en" lang="en" aria-current={lang === "en" ? "true" : undefined}>
        EN
      </a>
    </span>
  );
}
