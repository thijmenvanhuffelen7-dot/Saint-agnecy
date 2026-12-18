import Button from "@/components/Button";
import CaseCard from "@/components/CaseCard";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import SplitHeading from "@/components/SplitHeading";
import TransitionLink from "@/components/TransitionLink";
import { cases, quote, services } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-10 pt-32 md:pb-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-[20vw] -top-[25vw] h-[70vw] w-[70vw] rounded-full bg-saint/20 blur-[140px]"
        />
        <div className="container-x relative">
          <div className="load-fade mb-8 flex items-center gap-3 md:mb-12">
            <span className="h-2 w-2 rounded-full bg-saint" />
            <span className="eyebrow text-bone/70">Influencer & PR bureau — Nederland</span>
          </div>

          <SplitHeading
            as="h1"
            trigger="load"
            dot
            text={"Wij maken\nmerken\nonvergetelijk"}
            className="font-display text-[13vw] md:text-[11.5vw]"
          />

          <div className="mt-10 grid gap-8 md:mt-16 md:grid-cols-12 md:items-end">
            <p
              className="load-fade max-w-md text-lg leading-relaxed text-bone/75 md:col-span-5 md:text-xl"
              style={{ animationDelay: "0.55s" }}
            >
              We verbinden merken met de creators en media die ertoe doen. Strategisch bedacht,
              met smaak uitgevoerd.
            </p>
            <div className="load-fade flex flex-wrap gap-3 md:col-span-7 md:justify-end" style={{ animationDelay: "0.7s" }}>
              <Button href="/contact">Start een project</Button>
              <Button href="/diensten" variant="outline">Bekijk diensten</Button>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* ---------- Statement ---------- */}
      <section className="container-x py-28 md:py-44">
        <div className="grid gap-10 md:grid-cols-12">
          <p className="eyebrow md:col-span-3">(Over ons)</p>
          <Reveal as="p" className="text-[1.75rem] leading-[1.2] tracking-tight md:col-span-9 md:text-[3.4vw] md:leading-[1.12]">
            Saint is een boutique bureau voor merken die liever{" "}
            <span className="text-bone/40">opvallen dan meedoen.</span> We kiezen creators op smaak
            en geloofwaardigheid, niet op volgers. Elk verhaal krijgt de aandacht van een atelier.
          </Reveal>
        </div>
      </section>

      {/* ---------- Diensten ---------- */}
      <section className="container-x pb-28 md:pb-44" aria-labelledby="diensten-kop">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <SplitHeading text="Wat we doen" className="font-display text-[14vw] md:text-[8vw]" />
          <Reveal>
            <TransitionLink href="/diensten" className="link-line text-sm uppercase tracking-[0.18em]">
              Alle diensten →
            </TransitionLink>
          </Reveal>
        </div>
        <h2 id="diensten-kop" className="sr-only">Diensten</h2>
        <ul className="border-t border-bone/15">
          {services.map((s) => (
            <li key={s.slug}>
              <TransitionLink
                href={`/diensten#${s.slug}`}
                className="group grid grid-cols-12 items-baseline gap-4 border-b border-bone/15 py-8 transition-colors duration-500 hover:bg-bone/[0.03] md:py-12"
              >
                <span className="col-span-2 text-sm text-mute md:col-span-1">{s.number}</span>
                <span className="col-span-10 font-display text-[9vw] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 md:col-span-6 md:text-[5vw]">
                  {s.title}
                </span>
                <span className="col-span-10 col-start-3 max-w-sm text-bone/60 md:col-span-4 md:col-start-8">
                  {s.short}
                </span>
                <span aria-hidden className="hidden text-right text-2xl transition-transform duration-500 group-hover:-rotate-45 md:col-span-1 md:block">
                  →
                </span>
              </TransitionLink>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Cases ---------- */}
      <section className="container-x pb-28 md:pb-44" aria-labelledby="cases-kop">
        <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
          <SplitHeading text={"Geselecteerd\nwerk"} className="font-display text-[13vw] md:col-span-8 md:text-[8vw]" />
          <Reveal as="p" className="max-w-sm text-bone/60 md:col-span-4 md:justify-self-end">
            Een greep uit campagnes waar we trots op zijn. Elk met een eigen verhaal en meetbaar resultaat.
          </Reveal>
        </div>
        <h2 id="cases-kop" className="sr-only">Cases</h2>
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 md:gap-y-24">
          {cases.map((c, i) => (
            <Reveal key={c.client} className={i % 2 === 1 ? "md:mt-40" : ""}>
              <CaseCard {...c} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Quote ---------- */}
      <section className="bg-bone py-28 text-ink md:py-44">
        <div className="container-x">
          <figure className="grid gap-10 md:grid-cols-12">
            <span aria-hidden className="font-display text-[30vw] leading-[0.7] text-saint md:col-span-2 md:text-[12vw]">
              “
            </span>
            <div className="md:col-span-9">
              <Reveal as="blockquote" className="text-[1.9rem] leading-[1.15] tracking-tight md:text-[3.6vw] md:leading-[1.08]">
                {quote.text}
              </Reveal>
              <Reveal as="figcaption" delay={0.15} className="mt-10 flex items-center gap-4 text-sm">
                <span className="h-px w-10 bg-ink/40" />
                <span>
                  <strong className="font-medium">{quote.author}</strong>
                  <span className="text-ink/55"> — {quote.role}</span>
                </span>
              </Reveal>
            </div>
          </figure>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="container-x relative py-32 text-center md:py-48">
        <p className="eyebrow mb-8">Klaar voor de volgende stap?</p>
        <SplitHeading text={"Laten we\npraten"} dot className="font-display text-[19vw] md:text-[13vw]" />
        <Reveal delay={0.2} className="mt-14 flex justify-center">
          <Button href="/contact">Plan een kennismaking</Button>
        </Reveal>
      </section>
    </>
  );
}
