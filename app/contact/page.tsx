import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

const description =
  "Neem contact op met Saint Agency voor influencer campagnes, PR en contentproductie. Mail thijmen@saintagency.nl of stuur een bericht.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact — Saint Agency", description, url: "/contact" },
};

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={"Laten we\niets maken"}
        intro="Vertel ons over je merk en je ambitie. We reageren binnen twee werkdagen met een eerlijke eerste blik."
      />

      <section className="container-x pb-28 md:pb-44">
        <div className="grid gap-16 md:grid-cols-12">
          <Reveal stagger as="div" className="flex flex-col gap-10 md:col-span-4">
            <div>
              <p className="eyebrow mb-3">E-mail</p>
              <a href={`mailto:${site.email}`} className="link-line text-2xl md:text-3xl">{site.email}</a>
            </div>
            <div>
              <p className="eyebrow mb-3">Instagram</p>
              <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="link-line text-2xl md:text-3xl">
                @{site.instagram}
              </a>
            </div>
            <div>
              <p className="eyebrow mb-3">Werkgebied</p>
              <p className="text-2xl md:text-3xl">Nederland & Europa</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-7 md:col-start-6">
            <LeadForm
              kind="contact"
              submitLabel="Verstuur bericht"
              fields={[
                { name: "naam", label: "Naam", required: true },
                { name: "email", label: "E-mailadres", type: "email", required: true },
                { name: "bedrijf", label: "Bedrijf / merk" },
                {
                  name: "dienst",
                  label: "Waar kunnen we helpen?",
                  type: "select",
                  options: ["Influencer campagne", "Creator matching", "PR en media", "Contentproductie", "Weet ik nog niet"],
                },
                {
                  name: "budget",
                  label: "Indicatie budget",
                  type: "select",
                  options: ["Tot € 5.000", "€ 5.000 – € 15.000", "€ 15.000 – € 50.000", "Meer dan € 50.000"],
                },
                { name: "bericht", label: "Je bericht", type: "textarea", required: true },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
