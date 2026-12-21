import type { Metadata } from "next";
import { fontVars } from "@/lib/fonts";
import { site } from "@/lib/site";
import "./globals.css";

// 404 voor adressen die buiten de Nederlandse en Engelse site vallen.
export const metadata: Metadata = { metadataBase: new URL(site.url), title: "404 · Saint Agency", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="nl" className={fontVars}>
      <body>
        <section className="hero" style={{ minHeight: "100svh" }}>
          <div className="wrap">
            <p className="eyebrow">404</p>
            <h1>
              Deze pagina bestaat niet. <span className="grad">This page doesn&apos;t exist.</span>
            </h1>
            <div style={{ marginTop: 40, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="/" className="btn o">
                Naar home
              </a>
              <a href="/en" className="btn o">
                English home
              </a>
            </div>
          </div>
        </section>
      </body>
    </html>
  );
}
