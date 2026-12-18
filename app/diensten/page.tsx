import type { Metadata } from "next";
import Button from "@/components/Button";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SplitHeading from "@/components/SplitHeading";
import { campaigns, processSteps, services } from "@/lib/site";

const description =
  "Welkomstmails, herinneringen bij een verlaten winkelwagen, herhaalaankopen en nieuwsbrieven. Dit is wat Saint Agency voor je webshop doet.";

export const metadata: Metadata = {
  title: "Wat we doen",
  description,
  alternates: { canonical: "/diensten" },
  openGraph: { title: "Wat we doen | Saint Agency", description, url: "/diensten" },
};

const blocks = [...services, campaigns];

export default function Diensten() {
  return (
    <>
      <PageHero
        title={"Wat we\ndoen"}
        intro="Wij bouwen en beheren de e-mails die automatisch verkopen. Plus campagnes en nieuwsbrieven, als je iets te vertellen hebt."
      />

      <section className="container-x pb-28 md:pb-44">
        {blocks.map((s) => (
          <article
            key={s.slug}
            id={s.slug}
            className="grid scroll-mt-28 gap-8 border-t border-bone/15 py-16 md:grid-cols-12 md:py-24"
          >
            <p className="text-sm text-bone/40 md:col-span-1">{s.number}</p>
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
                    <span className="text-bone/30">+</span>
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
          <SplitHeading text={"Hoe het\ngaat"} className="font-display text-[14vw] md:col-span-5 md:text-[6vw]" />
          <Reveal as="ol" stagger className="grid gap-10 md:col-span-6 md:col-start-7">
            {processSteps.map((step) => (
              <li key={step.number}>
                <p className="text-sm text-bone/40">{step.number}</p>
                <p className="mt-3 font-display text-4xl">{step.title}</p>
                <p className="mt-2 text-bone/60">{step.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="container-x py-28 text-center md:py-40">
        <SplitHeading text={"Plan een gratis\nanalyse"} className="font-display text-[12vw] md:text-[7vw]" />
        <Reveal delay={0.2} className="mt-12 flex justify-center">
          <Button href="/contact">Gratis analyse aanvragen</Button>
        </Reveal>
      </section>
    </>
  );
}
