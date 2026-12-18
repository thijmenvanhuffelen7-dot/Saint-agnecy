import Button from "@/components/Button";
import CaseCard from "@/components/CaseCard";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import SplitHeading from "@/components/SplitHeading";
import TransitionLink from "@/components/TransitionLink";
import { cases, quote, services, site } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative flex min-h-[100svh] flex-col justify-end pb-10 pt-32 md:pb-14">
        <div className="container-x">
          <SplitHeading
            as="h1"
            trigger="load"
            dot
            text={"Merken waar\nover gepraat\nwordt"}
            className="font-display text-[15vw] md:text-[11.5vw]"
          />

          <div className="mt-10 grid gap-8 md:mt-16 md:grid-cols-12 md:items-end">
            <p
              className="load-fade max-w-md text-lg leading-relaxed text-bone/75 md:col-span-5 md:text-xl"
              style={{ animationDelay: "0.55s" }}
            >
              Saint is een influencer- en PR-bureau. We koppelen je merk aan creators die er echt
              iets mee hebben, en zorgen dat de media je weet te vinden.
            </p>
            <div className="load-fade flex flex-wrap gap-3 md:col-span-7 md:justify-end" style={{ animationDelay: "0.7s" }}>
              <Button href="/contact">Neem contact op</Button>
              <Button href="/diensten" variant="outline">Wat we doen</Button>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* ---------- Over ---------- */}
      <section className="container-x py-28 md:py-44">
        <div className="grid gap-10 md:grid-cols-12">
          <p className="text-sm text-bone/50 md:col-span-3">Over Saint</p>
          <Reveal as="p" className="text-[1.75rem] leading-[1.2] tracking-tight md:col-span-9 md:text-[3.4vw] md:leading-[1.12]">
            Bij Saint praat je direct met de mensen die je campagne maken. We kiezen creators op wat
            ze maken en wie ze bereiken, en we zeggen alleen ja als we weten dat we het waar kunnen maken.
          </Reveal>
        </div>
      </section>

      {/* ---------- Diensten ---------- */}
      <section className="container-x pb-28 md:pb-44">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <SplitHeading text="Wat we doen" className="font-display text-[14vw] md:text-[8vw]" />
          <Reveal>
            <TransitionLink href="/diensten" className="link-line text-sm">
              Alle diensten bekijken
            </TransitionLink>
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
      </section>

      {/* ---------- Werk (alleen zichtbaar als er cases in lib/site.ts staan) ---------- */}
      {cases.length > 0 && (
        <section className="container-x pb-28 md:pb-44">
          <SplitHeading text="Werk" className="mb-14 font-display text-[14vw] md:mb-20 md:text-[8vw]" />
          <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 md:gap-y-24">
            {cases.map((c, i) => (
              <Reveal key={c.client + c.title} className={i % 2 === 1 ? "md:mt-40" : ""}>
                <CaseCard {...c} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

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

      {/* ---------- Contact ---------- */}
      <section className="container-x py-32 md:py-48">
        <SplitHeading text={"Zin om\nte praten?"} className="font-display text-[19vw] md:text-[13vw]" />
        <Reveal delay={0.2} className="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
          <Button href="/contact">Stuur een bericht</Button>
          <p className="text-bone/60">
            Of mail direct naar{" "}
            <a href={`mailto:${site.email}`} className="link-line text-bone">{site.email}</a>
          </p>
        </Reveal>
      </section>
    </>
  );
}
