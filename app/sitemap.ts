import type { MetadataRoute } from "next";
import { home, privacyPath, servicePath, servicesPath } from "@/lib/i18n";
import { allServices } from "@/lib/services";
import { site } from "@/lib/site";

// Elke pagina in het Nederlands en Engels, met verwijzing naar de andere taal.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { nl: home("nl"), en: home("en"), priority: 1 },
    { nl: servicesPath("nl"), en: servicesPath("en"), priority: 0.8 },
    ...allServices.map((s) => ({ nl: servicePath("nl", s.slug), en: servicePath("en", s.slug), priority: 0.7 })),
    { nl: privacyPath("nl"), en: privacyPath("en"), priority: 0.2 },
  ];
  const abs = (p: string) => `${site.url}${p === "/" ? "" : p}`;
  return pages.flatMap((p) =>
    (["nl", "en"] as const).map((lang) => ({
      url: abs(p[lang]),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: lang === "nl" ? p.priority : p.priority - 0.1,
      alternates: { languages: { nl: abs(p.nl), en: abs(p.en) } },
    })),
  );
}
