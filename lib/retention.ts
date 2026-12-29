// Teksten van de homepage (e-mail retention), per taal. Houd nl en en gelijk van opbouw.
// Koppen bestaan uit twee delen: het tweede deel staat cursief.
import type { Lang } from "./i18n";

const nl = {
  hero: {
    h1: ["Klanten die", "terugkomen."],
    p: "Wij bouwen en beheren de e‑mailmarketing van Shopify-webshops. Van welkomstmail tot de volgende bestelling.",
    cta: "Gratis analyse aanvragen",
    work: "Bekijk het werk",
    how: "Zo werkt het",
  },
  why: {
    h2: ["Een korting op vrijdag", "is geen plan."],
    list: ["Automatische mails", "Campagnes en nieuwsbrieven", "Tekst en ontwerp", "Pop-ups en formulieren", "Groepen op koopgedrag", "Testen en rapporteren"],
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
    h2: ["Jij kent je merk.", "Wij doen de rest."],
    steps: [
      { name: "Analyse", body: "Gratis. Je hoort waar klanten afhaken." },
      { name: "Voorstel", body: "Een plan met een vast maandbedrag." },
      { name: "Bouwen", body: "In jouw Klaviyo. Jij keurt elke mail goed." },
      { name: "Verbeteren", body: "Elke maand nieuwe mails en duidelijke cijfers." },
    ],
  },
  start: {
    h2: ["Zullen we eens", "meekijken?"],
    lead: "Je hoort binnen twee werkdagen van ons.",
    toolLabel: "Mailprogramma nu",
    tools: ["Klaviyo", "Shopify Email", "Mailchimp", "Een ander programma", "Nog geen"],
  },
};

export type Retention = typeof nl;

const en: Retention = {
  hero: {
    h1: ["Customers who", "come back."],
    p: "We build and run email marketing for Shopify stores. From the welcome email to the next order.",
    cta: "Request a free audit",
    work: "See the work",
    how: "How it works",
  },
  why: {
    h2: ["A discount on Friday", "is not a plan."],
    list: ["Automated emails", "Campaigns and newsletters", "Copy and design", "Pop-ups and forms", "Groups by buying behaviour", "Testing and reporting"],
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
    h2: ["You know your brand.", "We do the rest."],
    steps: [
      { name: "Audit", body: "Free. You hear where customers drop off." },
      { name: "Proposal", body: "A plan with a fixed monthly fee." },
      { name: "Build", body: "In your Klaviyo. You approve every email." },
      { name: "Improve", body: "New emails and clear numbers every month." },
    ],
  },
  start: {
    h2: ["Shall we", "take a look?"],
    lead: "You'll hear from us within two business days.",
    toolLabel: "Current email tool",
    tools: ["Klaviyo", "Shopify Email", "Mailchimp", "Another tool", "None yet"],
  },
};

export const retention: Record<Lang, Retention> = { nl, en };
