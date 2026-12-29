// Teksten van de homepage (e-mail retention), per taal. Houd nl en en gelijk van opbouw.
// Koppen bestaan uit twee delen, die elk op een eigen regel kunnen staan.
import type { Lang } from "./i18n";

const nl = {
  hero: {
    h1: ["Klanten die", "terugkomen."],
    p: "Wij maken en versturen de e‑mails van Shopify-webshops.",
    cta: "Gratis analyse aanvragen",
    work: "Bekijk portfolio",
    how: "Zo werkt het",
    window: "Nieuw bericht",
    to: "Aan:",
    toValue: "jouw Shopify-webshop",
    pick: "Kies een mail",
  },
  why: {
    h2: ["Wat we voor", "je doen"],
    lead: "Van de eerste aanmelding tot de volgende bestelling.",
    list: [
      { name: "Automatische mails", body: "Een welkomstmail, een herinnering bij een verlaten winkelwagen en mails na de aankoop." },
      { name: "Nieuwsbrieven", body: "Een vaste planning met je acties en nieuwe producten." },
      { name: "Tekst en ontwerp", body: "Wij schrijven de tekst en ontwerpen elke mail." },
      { name: "Pop-ups en formulieren", body: "Hiermee verzamel je e-mailadressen van bezoekers." },
      { name: "Groepen op koopgedrag", body: "Een vaste klant krijgt een andere mail dan een nieuwe." },
      { name: "Testen en rapporteren", body: "We testen de mails. Jij ziet elke maand de cijfers." },
    ],
  },
  visual: {
    flows: [
      ["Aangemeld", "Meteen", "Welkomstmail"],
      ["Winkelwagen verlaten", "1 uur later", "Herinnering"],
      ["Besteld", "2 weken later", "Past hierbij"],
    ],
    days: ["ma", "di", "wo", "do", "vr", "za", "zo"],
    pop: ["10% op je eerste bestelling", "Je e-mailadres", "Stuur mij de code"],
    groups: [
      ["Nieuwe klant", "Welkom"],
      ["Vaste klant", "Als eerste de nieuwe collectie"],
      ["Lang niet besteld", "Dit is er nieuw"],
    ],
    test: ["Onze kerstsale is begonnen", "30% korting, alleen tot kerst"],
    picked: "Gekozen",
  },
  work: {
    h2: ["Ons", "portfolio"],
    lead: "Klik op een mail om hem helemaal te zien. De merknamen hebben we weggehaald.",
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
    lead: "Het begint met een gratis analyse. Pas daarna beslis je of je verder wilt.",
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
    faq: [
      { q: "Wat kost het?", a: "De analyse is gratis. Daarna krijg je een voorstel met een vast bedrag per maand." },
      { q: "Met welk programma werken jullie?", a: "Met Klaviyo. Gebruik je nog iets anders, geef dat dan aan in het formulier." },
      { q: "Wat hebben jullie van mij nodig?", a: "Toegang tot je Shopify en Klaviyo, je logo en foto's van je producten." },
      { q: "Zie ik een mail voordat hij weggaat?", a: "Ja. Er gaat niets weg zonder jouw akkoord." },
    ],
    toolLabel: "Mailprogramma nu",
    tools: ["Klaviyo", "Shopify Email", "Mailchimp", "Een ander programma", "Nog geen"],
  },
};

export type Retention = typeof nl;

const en: Retention = {
  hero: {
    h1: ["Customers who", "come back."],
    p: "We write, design and send the emails for Shopify stores.",
    cta: "Request a free audit",
    work: "See portfolio",
    how: "How it works",
    window: "New message",
    to: "To:",
    toValue: "your Shopify store",
    pick: "Choose an email",
  },
  why: {
    h2: ["What we do", "for you"],
    lead: "From the first sign-up to the next order.",
    list: [
      { name: "Automated emails", body: "A welcome email, an abandoned cart reminder and emails after the purchase." },
      { name: "Newsletters", body: "A fixed schedule with your offers and new products." },
      { name: "Copy and design", body: "We write the copy and design every email." },
      { name: "Pop-ups and forms", body: "These collect email addresses from your visitors." },
      { name: "Groups by buying behaviour", body: "A regular customer gets a different email than a new one." },
      { name: "Testing and reporting", body: "We test the emails. You see the numbers every month." },
    ],
  },
  visual: {
    flows: [
      ["Signed up", "Right away", "Welcome email"],
      ["Left a cart", "1 hour later", "Reminder"],
      ["Ordered", "2 weeks later", "Goes well with"],
    ],
    days: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
    pop: ["10% off your first order", "Your email address", "Send me the code"],
    groups: [
      ["New customer", "Welcome"],
      ["Regular customer", "First look at the new collection"],
      ["No recent order", "Here's what's new"],
    ],
    test: ["Our Christmas sale is on", "30% off, only until Christmas"],
    picked: "Chosen",
  },
  work: {
    h2: ["Our", "portfolio"],
    lead: "Click an email to see it in full. We removed the brand names.",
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
    lead: "It starts with a free audit. You decide after that if you want to continue.",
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
    faq: [
      { q: "What does it cost?", a: "The audit is free. After that you get a proposal with a fixed monthly fee." },
      { q: "Which email tool do you use?", a: "Klaviyo. If you use something else, tell us in the form." },
      { q: "What do you need from me?", a: "Access to your Shopify and Klaviyo, your logo and photos of your products." },
      { q: "Do I see an email before it's sent?", a: "Yes. Nothing is sent without your approval." },
    ],
    toolLabel: "Current email tool",
    tools: ["Klaviyo", "Shopify Email", "Mailchimp", "Another tool", "None yet"],
  },
};

export const retention: Record<Lang, Retention> = { nl, en };
