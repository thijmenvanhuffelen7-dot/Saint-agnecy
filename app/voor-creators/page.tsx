import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SplitHeading from "@/components/SplitHeading";

const description =
  "Ben je creator en wil je samenwerken met merken die bij je passen? Meld je aan bij Saint Agency.";

export const metadata: Metadata = {
  title: "Voor creators",
  description,
  alternates: { canonical: "/voor-creators" },
  openGraph: { title: "Voor creators | Saint Agency", description, url: "/voor-creators" },
};

const reasons = [
  ["Merken die passen", "We vragen je alleen voor samenwerkingen die bij jou en je volgers passen. Nee zeggen mag altijd."],
  ["Duidelijke afspraken", "Je weet vooraf wat je moet maken, wat je ervoor krijgt en wanneer je betaald wordt."],
  ["Ruimte voor je eigen stijl", "Jij weet hoe je volgers reageren. We geven een richting mee, de rest laten we aan jou."],
  ["Eén vast contact", "Je hebt één persoon bij ons die je kunt appen, ook als het even niet om een deal gaat."],
];

export default function VoorCreators() {
  return (
    <>
      <PageHero
        title={"Voor\ncreators"}
        intro="We bouwen aan een vaste groep creators en zoeken mensen met een eigen stijl. Het aantal volgers maakt ons minder uit dan wat je maakt."
      />

      <section className="container-x pb-28 md:pb-40">
        <div className="grid gap-12 md:grid-cols-12">
          <p className="text-sm text-bone/50 md:col-span-3">Waarom met ons</p>
          <Reveal as="ul" stagger className="grid gap-px overflow-hidden bg-bone/10 sm:grid-cols-2 md:col-span-9">
            {reasons.map(([t, d], i) => (
              <li key={t} className="bg-ink p-8 md:p-12">
                <p className="font-display text-4xl md:text-5xl">{t}</p>
                <p className="mt-4 max-w-sm text-bone/60">{d}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="aanmelden" className="border-t border-bone/10">
        <div className="container-x grid gap-14 py-28 md:grid-cols-12 md:py-40">
          <div className="md:col-span-4">
            <SplitHeading text={"Meld je\naan"} className="font-display text-[18vw] md:text-[7vw]" />
            <Reveal as="p" className="mt-8 max-w-sm text-bone/60">
              Vertel wie je bent en wat je maakt. We lezen alles zelf en je hoort binnen twee weken
              van ons.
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
