import type { Metadata } from "next";
import Button from "@/components/Button";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SplitHeading from "@/components/SplitHeading";
import { services } from "@/lib/site";

const description =
  "Influencer campagnes, creator matching, PR en media en contentproductie. Ontdek hoe Saint Agency merken laat groeien met de juiste stemmen.";

export const metadata: Metadata = {
  title: "Diensten",
  description,
  alternates: { canonical: "/diensten" },
  openGraph: { title: "Diensten — Saint Agency", description, url: "/diensten" },
};

export default function Diensten() {
  return (
    <>
      <PageHero
        eyebrow="Diensten"
        title={"Alles voor\nje merk"}
        intro="Vier disciplines, één team. We werken los of als totaalpakket, altijd met dezelfde lat: alleen werk waar we zelf trots op zijn."
      />

      <section className="container-x pb-28 md:pb-44">
        {services.map((s) => (
          <article
            key={s.slug}
            id={s.slug}
            className="grid scroll-mt-28 gap-8 border-t border-bone/15 py-16 md:grid-cols-12 md:py-24"
          >
            <p className="text-sm text-mute md:col-span-1">{s.number}</p>
            <div className="md:col-span-5">
              <SplitHeading text={s.title} className="font-display text-[10vw] md:text-[4.6vw]" />
            </div>
            <div className="md:col-span-5 md:col-start-8">
              <Reveal as="p" className="text-xl leading-relaxed text-bone/85 md:text-2xl">
                {s.short}
              </Reveal>
              <Reveal as="p" delay={0.1} className="mt-6 leading-relaxed text-bone/60">
                {s.body}
              </Reveal>
              <Reveal as="ul" stagger className="mt-10 border-t border-bone/10">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-4 border-b border-bone/10 py-4 text-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-saint" />
                    {p}
                  </li>
                ))}
              </Reveal>
            </div>
          </article>
        ))}
      </section>

      <section className="border-t border-bone/10">
        <div className="container-x grid gap-12 py-28 md:grid-cols-12 md:py-40">
          <SplitHeading text={"Zo werken\nwe samen"} className="font-display text-[14vw] md:col-span-5 md:text-[6vw]" />
          <Reveal as="ol" stagger className="grid gap-10 sm:grid-cols-2 md:col-span-6 md:col-start-7">
            {[
              ["Kennismaking", "We leren je merk, doelen en publiek kennen. Eerlijk, zonder verkooppraatje."],
              ["Voorstel", "Binnen een week een scherp plan met creators, planning en budget."],
              ["Uitvoering", "Wij regelen alles. Jij keurt goed en houdt overzicht."],
              ["Resultaat", "Heldere rapportage met cijfers en lessen voor de volgende stap."],
            ].map(([t, d], i) => (
              <li key={t}>
                <p className="font-display text-5xl text-saint">0{i + 1}</p>
                <p className="mt-4 text-lg font-medium">{t}</p>
                <p className="mt-2 text-bone/60">{d}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="container-x py-28 text-center md:py-40">
        <SplitHeading text="Iets in gedachten?" dot className="font-display text-[14vw] md:text-[9vw]" />
        <Reveal delay={0.2} className="mt-12 flex justify-center">
          <Button href="/contact">Vertel ons erover</Button>
        </Reveal>
      </section>
    </>
  );
}
