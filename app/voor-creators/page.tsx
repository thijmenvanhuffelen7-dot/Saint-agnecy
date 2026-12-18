import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SplitHeading from "@/components/SplitHeading";

const description =
  "Creator en op zoek naar samenwerkingen met merken die bij je passen? Meld je aan bij Saint Agency: eerlijke deals, sterke merken en persoonlijke begeleiding.";

export const metadata: Metadata = {
  title: "Voor creators",
  description,
  alternates: { canonical: "/voor-creators" },
  openGraph: { title: "Voor creators — Saint Agency", description, url: "/voor-creators" },
};

const reasons = [
  ["Merken die bij je passen", "We matchen op smaak en publiek. Je zegt alleen ja tegen samenwerkingen waar je achter staat."],
  ["Eerlijke deals", "Duidelijke afspraken, transparante tarieven en betaling op tijd. Altijd."],
  ["Creatieve vrijheid", "Jij kent je publiek het best. Onze briefs geven richting, geen keurslijf."],
  ["Persoonlijke begeleiding", "Eén vast aanspreekpunt dat met je meedenkt over groei, tarieven en kansen."],
];

export default function VoorCreators() {
  return (
    <>
      <PageHero
        eyebrow="Voor creators"
        title={"Jouw stem,\nons netwerk"}
        intro="We werken met een selecte groep creators die iets te zeggen hebben. Geen massa, wel de beste merken en echte aandacht voor jouw groei."
      />

      <section className="container-x pb-28 md:pb-40">
        <div className="grid gap-12 md:grid-cols-12">
          <p className="eyebrow md:col-span-3">(Waarom Saint)</p>
          <Reveal as="ul" stagger className="grid gap-px overflow-hidden bg-bone/10 sm:grid-cols-2 md:col-span-9">
            {reasons.map(([t, d], i) => (
              <li key={t} className="bg-ink p-8 md:p-12">
                <p className="text-sm text-mute">0{i + 1}</p>
                <p className="mt-10 font-display text-4xl md:text-5xl">{t}</p>
                <p className="mt-4 max-w-sm text-bone/60">{d}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="aanmelden" className="border-t border-bone/10">
        <div className="container-x grid gap-14 py-28 md:grid-cols-12 md:py-40">
          <div className="md:col-span-4">
            <SplitHeading text={"Meld je\naan"} dot className="font-display text-[18vw] md:text-[7vw]" />
            <Reveal as="p" className="mt-8 max-w-sm text-bone/60">
              Vertel ons wie je bent en wat je maakt. We bekijken elke aanmelding persoonlijk en laten
              binnen twee weken van ons horen.
            </Reveal>
          </div>
          <Reveal className="md:col-span-7 md:col-start-6">
            <LeadForm
              kind="creator"
              submitLabel="Verstuur aanmelding"
              fields={[
                { name: "naam", label: "Naam", required: true },
                { name: "email", label: "E-mailadres", type: "email", required: true },
                { name: "instagram", label: "Instagram-handle", required: true },
                { name: "tiktok", label: "TikTok-handle" },
                {
                  name: "volgers",
                  label: "Totaal aantal volgers",
                  type: "select",
                  required: true,
                  options: ["Minder dan 10K", "10K – 50K", "50K – 250K", "250K – 1M", "Meer dan 1M"],
                },
                {
                  name: "niche",
                  label: "Jouw niche",
                  type: "select",
                  required: true,
                  options: ["Mode", "Beauty", "Lifestyle", "Food", "Reizen", "Sport", "Tech", "Anders"],
                },
                { name: "bericht", label: "Vertel iets over jezelf", type: "textarea" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
