import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { analysisFields, site } from "@/lib/site";

const description =
  "Vraag een gratis analyse aan bij Saint Agency. We kijken waar e-mail in je webshop omzet laat liggen.";

export const metadata: Metadata = {
  title: "Gratis analyse",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Gratis analyse | Saint Agency", description, url: "/contact" },
};

export default function Contact() {
  return (
    <>
      <PageHero
        title={"Plan een gratis\nanalyse"}
        intro="Vertel kort over je shop. We kijken waar e-mail nu omzet laat liggen en je hoort binnen twee werkdagen van ons."
      />

      <section className="container-x pb-28 md:pb-44">
        <div className="grid gap-16 md:grid-cols-12">
          <Reveal stagger as="div" className="flex flex-col gap-10 md:col-span-4">
            <div>
              <p className="mb-2 text-sm text-bone/50">E-mail</p>
              <a href={`mailto:${site.email}`} className="link-line text-2xl md:text-3xl">{site.email}</a>
            </div>
            <div>
              <p className="mb-2 text-sm text-bone/50">Voor wie</p>
              <p className="text-2xl md:text-3xl">Webshops op Shopify of WooCommerce</p>
            </div>
            <div>
              <p className="mb-2 text-sm text-bone/50">Waar</p>
              <p className="text-2xl md:text-3xl">Nederland</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-7 md:col-start-6">
            <LeadForm kind="analyse" submitLabel="Gratis analyse aanvragen" fields={analysisFields} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
