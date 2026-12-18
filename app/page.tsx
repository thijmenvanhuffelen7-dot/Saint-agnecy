import type { Metadata } from "next";
import Button from "@/components/Button";
import CaseCard from "@/components/CaseCard";
import Faq from "@/components/Faq";
import LeadForm from "@/components/LeadForm";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import SplitHeading from "@/components/SplitHeading";
import TransitionLink from "@/components/TransitionLink";
import { analysisFields, audience, campaigns, cases, faqs, processSteps, quote, services, site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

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
      <section className="relative flex min-h-[100svh] flex-col justify-end pb-10 pt-32 md:pb-14">
        <div className="container-x">
          <SplitHeading
            as="h1"
            trigger="load"
            dot
            text={"Meer omzet uit\nde klanten die\nje al hebt."}
            className="font-display text-[13vw] md:text-[8.4vw]"
          />

          <div className="mt-10 grid gap-8 md:mt-16 md:grid-cols-12 md:items-end">
            <p
              className="load-fade max-w-xl text-lg leading-relaxed text-bone/75 md:col-span-6 md:text-xl"
              style={{ animationDelay: "0.55s" }}
            >
              Wij bouwen en beheren de e-mails die automatisch verkopen: welkomstmails, verlaten
              winkelwagens, herhaalaankopen.
            </p>
            <div className="load-fade flex flex-wrap gap-3 md:col-span-6 md:justify-end" style={{ animationDelay: "0.7s" }}>
              <Button href="/contact">Gratis analyse aanvragen</Button>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* ---------- Probleem ---------- */}
      <section id="probleem" className="container-x py-28 md:py-44">
        <div className="grid gap-10 md:grid-cols-12">
          <p className="text-sm text-bone/50 md:col-span-3">Het probleem</p>
          <div className="md:col-span-9">
            <Reveal as="p" className="text-[1.75rem] leading-[1.2] tracking-tight md:text-[3.4vw] md:leading-[1.12]">
              De meeste webshops halen 20 tot 30% van hun omzet uit e-mail. Toch laten veel shops dat
              liggen, omdat er geen of slechte automatische mails zijn.
            </Reveal>
            <Reveal as="p" delay={0.12} className="mt-10 max-w-2xl text-lg leading-relaxed text-bone/65">
              Geen welkomstmail na een inschrijving. Geen herinnering als iemand iets in de
              winkelwagen laat liggen. Geen mail als een klant al een tijd niets heeft gekocht. Dat
              is omzet van mensen die je shop al kennen.
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Wat we doen ---------- */}
      <section id="diensten" className="container-x pb-28 md:pb-44">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <SplitHeading text="Wat we doen" className="font-display text-[14vw] md:text-[8vw]" />
          <Reveal>
            <Button href="/diensten" variant="outline">
              Alles over onze aanpak
            </Button>
          </Reveal>
        </div>
        <ul className="border-t border-bone/15">
          {services.map((s) => (
            <li key={s.slug}>
              <TransitionLink
                href={`/diensten#${s.slug}`}
                className="group grid grid-cols-12 items-baseline gap-4 border-b border-bone/15 py-8 md:py-12"
              >
                <span className="col-span-2 text-sm text-bone/40 md:col-span-1">{s.number}</span>
                <span className="col-span-10 font-display text-[9vw] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 md:col-span-6 md:text-[5vw]">
                  {s.title}
                </span>
                <span className="col-span-10 col-start-3 max-w-sm text-bone/60 md:col-span-5 md:col-start-8">
                  {s.short}
                </span>
              </TransitionLink>
            </li>
          ))}
        </ul>
        <Reveal className="mt-12 grid gap-6 border border-bone/15 p-8 md:mt-16 md:grid-cols-12 md:p-12">
          <p className="text-sm text-bone/40 md:col-span-1">{campaigns.number}</p>
          <div className="md:col-span-5">
            <h3 className="font-display text-4xl md:text-5xl">{campaigns.title}</h3>
          </div>
          <p className="text-lg leading-relaxed text-bone/65 md:col-span-6">{campaigns.short}</p>
        </Reveal>
      </section>

      {/* ---------- Werkwijze ---------- */}
      <section id="werkwijze" className="border-t border-bone/10">
        <div className="container-x py-28 md:py-44">
          <SplitHeading text="Werkwijze" className="mb-14 font-display text-[14vw] md:mb-20 md:text-[8vw]" />
          <Reveal as="ol" stagger className="grid gap-12 md:grid-cols-3 md:gap-10">
            {processSteps.map((step) => (
              <li key={step.number}>
                <p className="text-sm text-bone/40">{step.number}</p>
                <p className="mt-4 font-display text-4xl md:text-5xl">{step.title}</p>
                <p className="mt-4 leading-relaxed text-bone/60">{step.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- Voor wie ---------- */}
      <section id="voor-wie" className="bg-bone py-28 text-ink md:py-44">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <p className="text-sm text-ink/50 md:col-span-3">Voor wie</p>
          <div className="md:col-span-9">
            <SplitHeading text={audience.title} className="font-display text-[12vw] md:text-[5.4vw]" />
            <Reveal as="p" className="mt-10 max-w-2xl text-lg leading-relaxed text-ink/70 md:text-xl">
              {audience.intro}
            </Reveal>
            <Reveal as="ul" stagger className="mt-14 grid gap-px overflow-hidden bg-ink/10 sm:grid-cols-2">
              {audience.points.map(([label, value]) => (
                <li key={label} className="bg-bone p-8 md:p-10">
                  <p className="text-sm text-ink/45">{label}</p>
                  <p className="mt-3 text-2xl tracking-tight md:text-3xl">{value}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Resultaten ---------- */}
      <section id="resultaten" className="container-x py-28 md:py-44">
        <SplitHeading text="Resultaten" className="mb-14 font-display text-[14vw] md:mb-20 md:text-[8vw]" />
        {cases.length > 0 ? (
          <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 md:gap-y-24">
            {cases.map((c, i) => (
              <Reveal key={c.client + c.title} className={i % 2 === 1 ? "md:mt-40" : ""}>
                <CaseCard {...c} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="border border-bone/15 p-8 md:p-16">
            <p className="text-sm text-bone/50">Eerste case</p>
            <p className="mt-5 font-display text-[12vw] md:text-[5vw]">Binnenkort</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone/65">
              Hier komt het eerste resultaat van een webshop. Tot die tijd laten we in de gratis
              analyse zien waar e-mail bij jou nu omzet laat liggen.
            </p>
            <div className="mt-10">
              <Button href="/contact">Gratis analyse aanvragen</Button>
            </div>
          </Reveal>
        )}
      </section>

      {/* ---------- Quote (alleen zichtbaar als er een echte quote in lib/site.ts staat) ---------- */}
      {quote.text && (
        <section className="bg-bone py-28 text-ink md:py-44">
          <figure className="container-x grid gap-10 md:grid-cols-12">
            <div className="md:col-span-9 md:col-start-3">
              <Reveal as="blockquote" className="text-[1.9rem] leading-[1.15] tracking-tight md:text-[3.6vw] md:leading-[1.08]">
                “{quote.text}”
              </Reveal>
              <Reveal as="figcaption" delay={0.15} className="mt-10 text-sm">
                <strong className="font-medium">{quote.author}</strong>
                {quote.role && <span className="text-ink/55">, {quote.role}</span>}
              </Reveal>
            </div>
          </figure>
        </section>
      )}

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="container-x pb-28 md:pb-44">
        <SplitHeading text="Veelgestelde vragen" className="mb-14 font-display text-[12vw] md:mb-20 md:text-[6.5vw]" />
        <Faq items={faqs} />
      </section>

      {/* ---------- CTA + formulier ---------- */}
      <section id="analyse" className="border-t border-bone/10">
        <div className="container-x grid gap-14 py-28 md:grid-cols-12 md:py-40">
          <div className="md:col-span-5">
            <SplitHeading text={"Plan een gratis\nanalyse"} className="font-display text-[14vw] md:text-[5.6vw]" />
            <Reveal as="p" className="mt-8 max-w-md text-lg leading-relaxed text-bone/65">
              Vertel kort over je shop. We kijken waar e-mail nu omzet laat liggen en je hoort
              binnen twee werkdagen van ons.
            </Reveal>
            <Reveal delay={0.15} className="mt-8">
              <p className="text-bone/60">
                Of mail direct naar{" "}
                <a href={`mailto:${site.email}`} className="link-line text-bone">
                  {site.email}
                </a>
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="md:col-span-7">
            <LeadForm kind="analyse" submitLabel="Gratis analyse aanvragen" fields={analysisFields} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
