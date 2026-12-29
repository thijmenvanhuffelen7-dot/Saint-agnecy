// Teksten van de homepage (e-mail retention), per taal. Houd nl en en gelijk van opbouw.
// Koppen bestaan uit twee delen, die elk op een eigen regel kunnen staan.
import type { Lang } from "./i18n";

const nl = {
  hero: {
    h1: ["Klanten die", "terugkomen."],
    p: "Wij maken en versturen de e‑mails van Shopify-webshops.",
    cta: "Gratis analyse aanvragen",
    work: "Bekijk het werk",
    how: "Zo werkt het",
  },
  why: {
    h2: ["Wat we voor", "je doen"],
    lead: "Tik aan wat jij mist. Dat nemen we mee in je analyse.",
    list: ["Automatische mails", "Nieuwsbrieven", "Tekst en ontwerp", "Pop-ups en formulieren", "Groepen op koopgedrag", "Testen en rapporteren"],
  },
  work: {
    h2: ["Mails die je", "wél opent."],
    lead: "Campagnes die wij hebben ontworpen. De merknamen zijn afgeschermd. Klik op een mail om hem helemaal te zien.",
    open: "Bekijk de mail",
    close: "Sluiten",
    cta: "Zo'n mail voor jouw shop",
  },
  cases: {
    h2: ["Waarom hij", "zo is gemaakt."],
    lead: "Twee mails van dichtbij: wat het doel was en welke keuzes erin zitten.",
    goal: "Het doel",
    choices: "De keuzes",
  },
  reviews: { h2: ["Wat klanten", "zeggen."] },
  how: {
    h2: ["Zo gaan", "we te werk"],
    steps: [
      { name: "Analyse", body: "We bekijken je mails en je shop. Dat is gratis." },
      { name: "Voorstel", body: "Je krijgt een plan met een vast bedrag per maand." },
      { name: "Bouwen", body: "We werken in jouw Klaviyo. Er gaat niets weg zonder jouw akkoord." },
      { name: "Verbeteren", body: "Je krijgt elke maand nieuwe mails en de cijfers erbij." },
    ],
  },
  start: {
    h2: ["Vraag je", "analyse aan"],
    lead: "Je hoort binnen twee werkdagen van ons.",
    toolLabel: "Mailprogramma nu",
    wishLabel: "Mist nog",
    tools: ["Klaviyo", "Shopify Email", "Mailchimp", "Een ander programma", "Nog geen"],
  },
};

export type Retention = typeof nl;

const en: Retention = {
  hero: {
    h1: ["Customers who", "come back."],
    p: "We write, design and send the emails for Shopify stores.",
    cta: "Request a free audit",
    work: "See the work",
    how: "How it works",
  },
  why: {
    h2: ["What we do", "for you"],
    lead: "Tap what you're missing. We'll include it in your audit.",
    list: ["Automated emails", "Newsletters", "Copy and design", "Pop-ups and forms", "Groups by buying behaviour", "Testing and reporting"],
  },
  work: {
    h2: ["Emails you'd", "actually open."],
    lead: "Campaigns we designed. Brand names are hidden. Click an email to see it in full.",
    open: "View the email",
    close: "Close",
    cta: "Emails like this for you",
  },
  cases: {
    h2: ["Why it's", "made this way."],
    lead: "Two emails up close: what the goal was and which choices went into them.",
    goal: "The goal",
    choices: "The choices",
  },
  reviews: { h2: ["What clients", "say."] },
  how: {
    h2: ["How we", "work"],
    steps: [
      { name: "Audit", body: "We look at your emails and your store. This is free." },
      { name: "Proposal", body: "You get a plan with a fixed monthly fee." },
      { name: "Build", body: "We work in your Klaviyo. Nothing is sent without your approval." },
      { name: "Improve", body: "You get new emails every month, with the numbers." },
    ],
  },
  start: {
    h2: ["Request", "your audit"],
    lead: "You'll hear from us within two business days.",
    toolLabel: "Current email tool",
    wishLabel: "Missing",
    tools: ["Klaviyo", "Shopify Email", "Mailchimp", "Another tool", "None yet"],
  },
};

export const retention: Record<Lang, Retention> = { nl, en };
