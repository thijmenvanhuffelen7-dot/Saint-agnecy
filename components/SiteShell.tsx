import type { Metadata, Viewport } from "next";
import Floater from "@/components/Floater";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MenuCloser from "@/components/MenuCloser";
import Rise from "@/components/Rise";
import { t } from "@/lib/content";
import { fontVars } from "@/lib/fonts";
import { home, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";

// Gedeelde root-layout voor de Nederlandse en Engelse site.
export function siteMetadata(lang: Lang): Metadata {
  const m = t(lang).meta;
  return {
    metadataBase: new URL(site.url),
    title: { default: m.title, template: "%s · Saint Agency" },
    description: m.description,
    applicationName: site.name,
    alternates: { canonical: home(lang), languages: { nl: "/", en: "/en", "x-default": "/" } },
    openGraph: {
      type: "website",
      locale: lang === "en" ? "en_US" : "nl_NL",
      alternateLocale: lang === "en" ? "nl_NL" : "en_US",
      siteName: site.name,
      url: home(lang),
      title: m.title,
      description: m.description,
    },
    twitter: { card: "summary_large_image" },
  };
}

export const siteViewport: Viewport = { themeColor: "#F2F0EB", colorScheme: "light" };

export default function SiteShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: site.url,
    email: site.email,
    description: t(lang).meta.description,
    sameAs: [site.instagramUrl],
    areaServed: ["NL", "BE", "EU"],
    vatID: site.btw,
    identifier: { "@type": "PropertyValue", propertyID: "KvK", value: site.kvk },
  };
  return (
    <html lang={lang} className={fontVars}>
      <head>
        {/* Markeert dat JS actief is, zodat de scroll-animatie alleen dan begint met onzichtbare blokken */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <Floater lang={lang} />
        <Rise />
        <MenuCloser />
      </body>
    </html>
  );
}
