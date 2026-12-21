import Arrow from "@/components/Arrow";
import Faq from "@/components/Faq";
import Journey from "@/components/Journey";
import LeadForm from "@/components/LeadForm";
import { faqs, fit, services, site, steps } from "@/lib/site";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const marquee = ["SAINT AGENCY / MEER UIT JE LIJST", "E-MAIL DIE VERKOOPT ↗"];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      {/* ---------- Hero ---------- */}
      <section id="top" className="hero">
        <div className="orbs" aria-hidden>
          <span className="a" />
          <span className="b" />
          <span className="c" />
        </div>
        <div className="gridlines" aria-hidden />
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow star">Saint Agency / E-mailmarketing</p>
            <h1>
              Je klanten kopen graag nog een keer. <span className="grad">Help ze een handje.</span>
            </h1>
            <p className="lead">
              Wij bouwen en beheren de e-mails die automatisch verkopen. Welkomstmails, verlaten
              winkelwagens en herhaalaankopen. Meer omzet uit klanten die je al hebt, zonder dat jij er elke
              week mee bezig bent.
            </p>
            <div className="hero-cta">
              <a href="#start" className="btn o lg">
                Gratis analyse aanvragen
                <Arrow />
              </a>
              <a href="#wat-we-doen" className="link">
                Bekijk de aanpak <Arrow dir="s" />
              </a>
            </div>
            <p className="chip">
              <i aria-hidden /> Klaviyo × Shopify × WooCommerce
            </p>
          </div>

          <div className="stage" aria-hidden>
            <div className="ring" />
            <div className="meta">
              <span>De e-mail loop</span>
              <span>01 — 03 ↗</span>
            </div>
            <div className="phone">
              <div className="mail">
                <div className="top">
                  Jouw webshop · nu
                  <b>Leuk dat je er bent 👋</b>
                </div>
                <div className="img" />
                <div className="txt">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="prods">
                  <div />
                  <div />
                </div>
                <div className="mbtn">Bekijk de bestsellers</div>
              </div>
            </div>
            <div className="gcard c1">
              <span className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M7 17L17 7M8 7h9v9" />
                </svg>
              </span>
              <span>
                <small>01 / Inschrijven</small>
                Van inschrijving naar eerste order.
              </span>
            </div>
            <div className="gcard c2">
              <span className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 4h2l2.4 11h11L21 8H6.2" />
                  <circle cx="9" cy="19.5" r="1.3" />
                  <circle cx="17" cy="19.5" r="1.3" />
                </svg>
              </span>
              <span>
                <small>02 / Twijfelen</small>
                Bijna gekocht? Wij halen ze terug.
              </span>
            </div>
            <div className="gcard c3">
              <span className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
                  <path d="M3.5 7l8.5 6 8.5-6" />
                </svg>
              </span>
              <span>
                <small>03 / Terugkomen</small>
                De eerste aankoop? Pas het begin.
              </span>
            </div>
          </div>
        </div>
        <p className="scroll-hint">Scroll verder ↓</p>
      </section>

      {/* ---------- Ecosysteem ---------- */}
      <div className="eco">
        <div className="wrap">
          <p>Gebouwd rond jouw webshop</p>
          <ul>
            <li>shopify</li>
            <li>klaviyo</li>
            <li>WooCommerce</li>
          </ul>
        </div>
      </div>

      {/* ---------- Wat we doen ---------- */}
      <section id="wat-we-doen">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Wat we doen</p>
              <h2 className="rise">
                Drie flows. <span className="grad">Eén omzetmotor.</span>
              </h2>
            </div>
            <p className="lead rise">
              Van inschrijver naar klant. Van klant naar vaste klant. Wij schrijven, bouwen en koppelen de mails
              in Klaviyo, en daarna lopen ze vanzelf.
            </p>
          </div>
          <div className="cards3">
            {services.map((s, i) => (
              <article key={s.key} className="card rise" style={{ transitionDelay: `${i * 0.08}s` }}>
                <p className="num">
                  <span>0{i + 1}</span>
                  <b>✳</b>
                </p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <div className="tags">
                  {s.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <ul className="arrows">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <a href="#start" className="link">
                  Bespreek je kansen <Arrow />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Klantreis ---------- */}
      <section id="klantreis" style={{ background: "var(--bg-2)" }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Eén klant. Eén verbonden reis.</p>
              <h2 className="rise">
                De klik is niet <span className="grad">het eindpunt.</span>
              </h2>
            </div>
            <p className="lead rise">
              Een goede mail komt op het juiste moment. Bekijk hoe we de hele route volgen: van iemand die zich
              inschrijft tot een klant die blijft terugkomen.
            </p>
          </div>
          <div className="rise">
            <Journey />
          </div>
        </div>
      </section>

      {/* ---------- Marquee ---------- */}
      <div className="marquee" aria-hidden>
        <div className="track">
          {[0, 1, 2, 3].flatMap((k) => marquee.map((m) => <span key={`${k}${m}`}>{m}</span>))}
        </div>
      </div>

      {/* ---------- Over ons + aanpak ---------- */}
      <section id="over">
        <div className="wrap">
          <div className="about">
            <div>
              <p className="eyebrow">Over Saint Agency</p>
              <h2 className="rise">
                Jouw shop. <span className="grad">Onze mails.</span>
              </h2>
              <p className="lead rise" style={{ marginTop: 26 }}>
                Een webshop verdient meer dan een nieuwsbrief als er eens tijd voor is. Het verdient mails die elke
                dag hun werk doen, ook als jij met iets anders bezig bent.
              </p>
              <p className="lead rise">
                Saint Agency doet één ding: e-mailmarketing voor webshops. Geen tien diensten tegelijk, maar
                één vak dat we goed doen. Met korte lijnen en een helder plan.
              </p>
            </div>
            <ul className="pills rise">
              <li>
                <b>01</b> Gespecialiseerd in e-mail voor webshops.
              </li>
              <li>
                <b>02</b> Jij keurt alles goed voordat het live gaat.
              </li>
              <li>
                <b>03</b> Elke maand een helder overzicht van de resultaten.
              </li>
            </ul>
          </div>

          <div style={{ marginTop: 120 }}>
            <p className="eyebrow">Onze aanpak</p>
            <h2 className="rise">
              Geen losse mails. <span className="grad">Een plan dat klopt.</span>
            </h2>
            <ol className="steps3">
              {steps.map((s, i) => (
                <li key={s.kicker} className="rise" style={{ transitionDelay: `${i * 0.08}s` }}>
                  <small>{s.kicker}</small>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- Past het? ---------- */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="fit rise">
            <div>
              <p className="eyebrow">Past Saint bij jouw shop?</p>
              <h2>
                Mooie shop? <span className="grad">Daar beginnen we graag.</span>
              </h2>
              <p className="lead">
                Je hoeft nog niet te weten welke mails je nodig hebt. Als je meer wilt halen uit de klanten die je al
                hebt, is een gratis analyse een goede eerste stap.
              </p>
              <a href="#start" className="btn o">
                Laten we kennismaken
                <Arrow />
              </a>
            </div>
            <ol>
              {fit.map((f, i) => (
                <li key={f.title}>
                  <b>0{i + 1}</b>
                  <div>
                    <h4>{f.title}</h4>
                    <p>{f.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- Vragen ---------- */}
      <section id="vragen" style={{ paddingTop: 0 }}>
        <div className="wrap faq-wrap">
          <div>
            <p className="eyebrow">Goed om te weten</p>
            <h2 className="rise">
              Nog een <span className="grad">vraag?</span>
            </h2>
            <p className="lead rise" style={{ marginTop: 22 }}>
              Staat hij er niet bij? Mail naar{" "}
              <a href={`mailto:${site.email}`} style={{ color: "var(--blue)" }}>
                {site.email}
              </a>
              .
            </p>
          </div>
          <div className="rise">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      {/* ---------- Start ---------- */}
      <section id="start" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta-box">
            <div>
              <p className="eyebrow star">Klaar voor de volgende stap?</p>
              <h2>
                Laten we het <em>laten gebeuren.</em>
              </h2>
              <p className="lead">
                Vertel kort over je shop. We kijken waar e-mail nu omzet laat liggen en je hoort binnen twee
                werkdagen van ons.
              </p>
              <p className="mailto">
                Of mail direct naar <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            </div>
            <LeadForm />
          </div>
        </div>
      </section>
    </>
  );
}
