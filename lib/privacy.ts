// Privacyverklaring, per taal. Pas `updated` aan als de tekst verandert.
// Komt er een dienst bij die gegevens krijgt (statistieken, agenda, CRM), zet die dan bij "Wie krijgt je gegevens".
import type { Lang } from "./i18n";

type Section = { h: string; p?: string[]; list?: string[]; contact?: string };
type Doc = { title: string; description: string; updated: string; intro: string; sections: Section[] };

const nl: Doc = {
  title: "Privacyverklaring",
  description: "Welke gegevens Saint Agency via deze site krijgt, waarom, en hoe lang we ze bewaren.",
  updated: "Laatst aangepast op 30 december 2026",
  intro: "Hier lees je welke gegevens we van je krijgen via saintagency.nl, wat we ermee doen en wat jouw rechten zijn.",
  sections: [
    { h: "Wie zijn wij", p: ["Saint Agency is verantwoordelijk voor je gegevens. We staan ingeschreven bij de KvK onder nummer 97815845."], contact: "Stuur ons een e-mail" },
    {
      h: "Welke gegevens we krijgen",
      p: ["Als je een analyse aanvraagt, krijgen we wat je zelf invult:"],
      list: [
        "Je naam en e-mailadres.",
        "Je webshop en het mailprogramma dat je gebruikt.",
        "Op de pagina's van onze andere diensten ook je webshopplatform, je omzet per maand, waar je hulp bij zoekt en, als je dat invult, je telefoonnummer.",
        "Wat je verder in het bericht schrijft.",
      ],
    },
    {
      h: "Waarvoor we ze gebruiken",
      p: [
        "We gebruiken je gegevens om je aanvraag te beantwoorden, je analyse te maken en je een voorstel te sturen. Dat mag van de privacywet (AVG), omdat jij daar zelf om vraagt en het nodig is om tot een overeenkomst te komen. Werk je bij een bedrijf dat de aanvraag doet, dan is onze reden dat we de aanvraag van dat bedrijf willen beantwoorden (gerechtvaardigd belang).",
        "Je krijgt van ons geen nieuwsbrief door dit formulier. We verkopen je gegevens niet en nemen geen automatische besluiten over je.",
        "Je bent niet verplicht iets in te vullen. Zonder je naam, e-mailadres en webshop kunnen we alleen geen analyse maken.",
      ],
    },
    {
      h: "Wie krijgt je gegevens",
      p: ["Alleen de bedrijven die we nodig hebben om de site en onze mail te laten werken:"],
      list: [
        "Vercel, waar de site draait. Vercel verwerkt ook technische gegevens van bezoekers, zoals je IP-adres, om de site te tonen en te beveiligen.",
        "Resend, dat het formulier naar onze mailbox kan sturen.",
        "Ons mailprogramma, waar je aanvraag binnenkomt.",
      ],
    },
    { h: "Gegevens buiten Europa", p: ["Vercel en Resend zijn Amerikaanse bedrijven. Je gegevens kunnen dus in de Verenigde Staten terechtkomen. Daarvoor gelden de afspraken die de Europese Unie heeft goedgekeurd: het EU-VS-dataprivacykader of de standaardcontractbepalingen."] },
    { h: "Hoe lang we ze bewaren", p: ["Word je geen klant, dan verwijderen we je aanvraag uiterlijk een jaar na ons laatste contact. Word je wel klant, dan bewaren we je gegevens zolang we samenwerken. Facturen moeten we van de Belastingdienst zeven jaar bewaren."] },
    { h: "Cookies", p: ["Deze site plaatst geen cookies en gebruikt geen programma's die je volgen."] },
    {
      h: "Jouw rechten",
      p: [
        "Je mag je gegevens inzien, laten verbeteren, laten verwijderen of meenemen. Je mag ook vragen om het gebruik te beperken of er bezwaar tegen maken. Stuur ons een e-mail, dan hoor je binnen een maand van ons.",
        "Ben je het niet eens met hoe wij met je gegevens omgaan? Dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens.",
      ],
      contact: "Stuur ons een e-mail",
    },
  ],
};

const en: Doc = {
  title: "Privacy statement",
  description: "Which details Saint Agency receives through this site, why, and how long we keep them.",
  updated: "Last updated on 30 December 2026",
  intro: "This page explains which details we receive through saintagency.nl, what we do with them and what your rights are.",
  sections: [
    { h: "Who we are", p: ["Saint Agency is responsible for your details. We are registered with the Dutch Chamber of Commerce (KvK) under number 97815845."], contact: "Send us an email" },
    {
      h: "What we receive",
      p: ["When you request an audit, we receive what you fill in:"],
      list: [
        "Your name and email address.",
        "Your store and the email tool you use.",
        "On the pages of our other services, also your store platform, your monthly revenue, what you need help with and, if you enter it, your phone number.",
        "Anything else you write in the message.",
      ],
    },
    {
      h: "What we use it for",
      p: [
        "We use your details to answer your request, make your audit and send you a proposal. Privacy law (GDPR) allows this because you ask for it yourself and it is needed to reach an agreement. If you work for the company making the request, our reason is that we want to answer that company's request (legitimate interest).",
        "This form does not sign you up for a newsletter. We don't sell your details and don't make automated decisions about you.",
        "You don't have to fill in anything. Without your name, email address and store, we just can't make an audit.",
      ],
    },
    {
      h: "Who receives your details",
      p: ["Only the companies we need to run the site and our email:"],
      list: [
        "Vercel, which hosts the site. Vercel also processes technical details of visitors, such as your IP address, to show and secure the site.",
        "Resend, which can send the form to our mailbox.",
        "Our email provider, where your request arrives.",
      ],
    },
    { h: "Details outside Europe", p: ["Vercel and Resend are American companies, so your details may end up in the United States. This is covered by agreements approved by the European Union: the EU-U.S. Data Privacy Framework or the standard contractual clauses."] },
    { h: "How long we keep them", p: ["If you don't become a client, we delete your request no later than one year after our last contact. If you do, we keep your details for as long as we work together. Dutch tax law requires us to keep invoices for seven years."] },
    { h: "Cookies", p: ["This site sets no cookies and uses no tools that track you."] },
    {
      h: "Your rights",
      p: [
        "You can ask to see, correct, delete or transfer your details. You can also ask us to limit how we use them, or object to it. Send us an email and you'll hear from us within a month.",
        "Do you disagree with how we handle your details? You can file a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens).",
      ],
      contact: "Send us an email",
    },
  ],
};

export const privacy: Record<Lang, Doc> = { nl, en };
