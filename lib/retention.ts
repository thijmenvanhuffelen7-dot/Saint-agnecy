// Teksten van de homepage (e-mail retention), per taal. Houd nl en en gelijk van opbouw.
// Koppen bestaan uit twee delen: het tweede deel staat cursief.
import type { Lang } from "./i18n";

const nl = {
  hero: {
    h1: ["Klanten die", "terugkomen."],
    p: "Wij bouwen en beheren de e‑mailmarketing van Shopify-webshops. Van welkomstmail tot de volgende bestelling.",
    cta: "Gratis analyse aanvragen",
    alts: ["Zak koffie op een houten tafel", "Gebreide trui aan een hanger", "Flesje serum op roze steen", "Stapel truien op een kruk"],
    work: "Bekijk het werk",
    how: "Zo werkt het",
  },
  why: {
    h2: ["Een korting op vrijdag", "is geen plan."],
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
    wishLabel: "Mist nog",
    tools: ["Klaviyo", "Shopify Email", "Mailchimp", "Een ander programma", "Nog geen"],
  },
};

export type Retention = typeof nl;

const en: Retention = {
  hero: {
    h1: ["Customers who", "come back."],
    p: "We build and run email marketing for Shopify stores. From the welcome email to the next order.",
    cta: "Request a free audit",
    alts: ["Bag of coffee on a wooden table", "Knitted jumper on a hanger", "Bottle of serum on pink stone", "Stack of jumpers on a stool"],
    work: "See the work",
    how: "How it works",
  },
  why: {
    h2: ["A discount on Friday", "is not a plan."],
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
    wishLabel: "Missing",
    tools: ["Klaviyo", "Shopify Email", "Mailchimp", "Another tool", "None yet"],
  },
};

export const retention: Record<Lang, Retention> = { nl, en };
