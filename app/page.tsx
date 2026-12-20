import Faq from "@/components/Faq";
import LeadForm from "@/components/LeadForm";
import { audience, faqs, services, site, steps } from "@/lib/site";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      {/* ---------- Hero ---------- */}
      <section id="top" className="hero">
        <div className="wrap">
          <p className="eyebrow">E-mailmarketing voor webshops</p>
          <h1>
            Meer omzet uit <em>je eigen klanten.</em>
          </h1>
          <div className="hero-lead">
            <p className="lead">
              <b>De meeste webshops halen 20 tot 30% van hun omzet uit e-mail.</b> Toch blijft het vaak
              liggen: geen welkomstmail, geen herinnering bij een volle winkelwagen, geen mail als een klant
              al maanden niets kocht.
            </p>
            <p className="lead">
              Saint Agency bouwt en beheert de e-mails die dat wél doen.{" "}
              <b>Automatisch, in jouw toon, en zonder dat jij er elke week mee bezig bent.</b>
            </p>
          </div>
          <a href="#start" className="btn p">
            Gratis analyse aanvragen
          </a>
          <div className="builtfor">
            <span>Werkt met</span>
            <b>Klaviyo</b>
            <b>Shopify</b>
            <b>WooCommerce</b>
          </div>
        </div>
      </section>

      {/* ---------- Wat we doen ---------- */}
      <section id="wat-we-doen" className="green">
        <div className="wrap">
          <p className="eyebrow">Wat we doen</p>
          <h2 className="rise">
            Geen losse mailtjes. <br />
            <em>Een systeem dat elke dag verkoopt.</em>
          </h2>
          <p className="lead rise" style={{ marginTop: 26 }}>
            Wij schrijven, bouwen en koppelen de mails in Klaviyo. Ze gaan vanzelf de deur uit, bij elke
            nieuwe inschrijver, elke verlaten winkelwagen en elke klant die stil valt.
          </p>
          <ul className="diensten rise">
            {services.map((s) => (
              <li key={s}>
                <span className="tick" aria-hidden>
                  ✓
                </span>
                {s}
              </li>
            ))}
          </ul>
          <div className="quote rise">
            <p>Klanten die al bij je kochten, zijn je goedkoopste omzet. Wij zorgen dat ze terugkomen.</p>
            <a href="#start" className="btn p mobile-full">
              Gratis analyse
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Werkwijze ---------- */}
      <section id="werkwijze" className="sec-white">
        <div className="wrap">
          <div className="onb-kop">
            <div>
              <p className="eyebrow">Werkwijze</p>
              <h2 className="rise">
                Jij runt je shop. <br />
                <em>Wij doen de mails.</em>
              </h2>
              <p className="lead rise">
                Geen lange trajecten en geen stapels formulieren. We beginnen met een gratis analyse, schrijven
                en bouwen alles zelf, en jij keurt goed voordat er iets live gaat. Daarna houden we het bij.
              </p>
            </div>
            <div className="env rise" aria-hidden>
              <div className="wax">
                <span>S</span>
              </div>
            </div>
          </div>
          <ol className="onb rise">
            {steps.map((s, i) => (
              <li key={s.title} className={s.live ? "live" : undefined}>
                <span className="n">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-cta">
            <a href="#start" className="btn p">
              Gratis analyse aanvragen
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Voor wie ---------- */}
      <section id="voor-wie">
        <div className="wrap who">
          <div>
            <p className="eyebrow">Voor wie</p>
            <h2 className="rise">
              Voor webshops <em>die al verkopen.</em>
            </h2>
            <p className="lead rise">
              Groot genoeg om e-mail serieus te laten werken. Klein genoeg om het zelf niet allemaal bij te
              houden.
            </p>
            <div className="capbox rise">
              <p className="big">
                €10k <em>tot</em> €100k
              </p>
              <p>Omzet per maand. Daar past onze aanpak het beste bij.</p>
            </div>
          </div>
          <ul className="list rise">
            {audience.fit.map(([title, body]) => (
              <li key={title}>
                <span className="tick" aria-hidden>
                  ✓
                </span>
                <div>
                  <b>{title}</b>
                  <p>{body}</p>
                </div>
              </li>
            ))}
            {audience.noFit.map(([title, body]) => (
              <li key={title}>
                <span className="tick no" aria-hidden>
                  ✕
                </span>
                <div>
                  <b>{title}</b>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Vragen ---------- */}
      <section id="vragen" className="sec-white">
        <div className="wrap faq-grid">
          <div>
            <p className="eyebrow">Vragen</p>
            <h2 className="rise">
              Goed om te <em>weten.</em>
            </h2>
            <p className="lead rise">
              Staat je vraag er niet bij? Mail naar <a href={`mailto:${site.email}`} style={{ color: "var(--green)" }}>{site.email}</a>.
            </p>
          </div>
          <div className="rise">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      {/* ---------- Start ---------- */}
      <section id="start">
        <div className="wrap start">
          <div>
            <p className="eyebrow">Gratis analyse</p>
            <h2>
              Benieuwd wat er blijft liggen? <em>Vraag het aan.</em>
            </h2>
            <p className="lead">Vertel kort over je shop. Je hoort binnen twee werkdagen van ons.</p>
            <div className="promise">
              <div>
                <span className="n">1</span>
                <div>
                  <h4>We bekijken je shop</h4>
                  <p>Je huidige mails, je lijst en waar klanten afhaken.</p>
                </div>
              </div>
              <div>
                <span className="n">2</span>
                <div>
                  <h4>Je krijgt een helder beeld</h4>
                  <p>Wat e-mail voor jou kan opleveren, in gewone taal.</p>
                </div>
              </div>
              <div>
                <span className="n">3</span>
                <div>
                  <h4>Jij beslist</h4>
                  <p>Een voorstel met een vast maandbedrag. Je zit nergens aan vast.</p>
                </div>
              </div>
            </div>
          </div>
          <LeadForm />
        </div>
      </section>
    </>
  );
}
