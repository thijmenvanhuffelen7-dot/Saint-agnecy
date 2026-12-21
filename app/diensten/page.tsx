import type { Metadata } from "next";
import Arrow from "@/components/Arrow";
import Categories from "@/components/Categories";
import StartSection from "@/components/StartSection";

const description =
  "AI en automatisering, advertising, webshops, e-mailmarketing en content. Alle diensten van Saint Agency op een rij.";

export const metadata: Metadata = {
  title: "Diensten",
  description,
  alternates: { canonical: "/diensten" },
  openGraph: { title: "Diensten · Saint Agency", description, url: "/diensten" },
};

export default function Diensten() {
  return (
    <>
      <section className="svc-hero">
        <div className="orbs" aria-hidden>
          <span className="a" />
          <span className="b" />
        </div>
        <div className="wrap">
          <p className="crumbs">
            <a href="/">Home</a> / <span>Diensten</span>
          </p>
          <p className="eyebrow star">Eén team. Verschillende vakgebieden.</p>
          <h1>
            Alles voor je groei. <span className="grad">Onder één dak.</span>
          </h1>
          <p className="lead">
            Van de eerste advertentie tot een klant die blijft terugkomen. Van losse cijfers tot minder handwerk.
            Kies het onderwerp dat bij je vraag past, of laat ons meekijken naar het geheel.
          </p>
          <a href="#start" className="btn o lg">
            Bespreek je groeivraag
            <Arrow />
          </a>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Categories />
        </div>
      </section>
      <StartSection />
    </>
  );
}
