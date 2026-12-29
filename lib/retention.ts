// Teksten van de homepage (e-mail retention), per taal. Houd nl en en gelijk van opbouw.
// Koppen bestaan uit twee delen: het tweede deel staat cursief.
import type { Lang } from "./i18n";

const nl = {
  hero: {
    h1: ["Klanten die", "terugkomen."],
    bold: "Een nieuwe klant binnenhalen kost geld. Zonde als het bij één bestelling blijft.",
    p1: "Saint Agency bouwt en beheert de e‑mailmarketing van Shopify-webshops in Klaviyo. Van de eerste welkomstmail tot het moment dat iemand opnieuw bestelt.",
    p2: "Geen vaste sjablonen en geen accountmanager. Je praat direct met degene die je mails maakt.",
    cta: "Gratis analyse aanvragen",
    work: "Bekijk het werk",
    how: "Zo werkt het",
  },
  why: {
    h2: ["Een korting op vrijdag", "is geen plan."],
    lead: "Wij kijken wat iemand kocht, wanneer dat was en wat diegene nu nodig heeft. Daar maken we de mail voor.",
    list: ["Automatische mails", "Campagnes en nieuwsbrieven", "Tekst en ontwerp", "Pop-ups en formulieren", "Groepen op koopgedrag", "Testen en rapporteren"],
    card: "We sturen niet meer mail dan nodig is. We sturen mail waar iemand iets aan heeft.",
    cta: "Laten we kennismaken",
  },
  work: {
    h2: ["Mails die je", "wél opent."],
    lead: "Campagnes die Thijmen heeft ontworpen. De merknamen zijn afgeschermd. Klik op een mail om hem helemaal te zien.",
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
    lead: "Je hoeft geen briefing te schrijven. We bekijken je shop, je klanten en wat je nu verstuurt. Daarna komen wij met het plan, en jij keurt goed wat we maken.",
    steps: [
      { name: "Analyse", body: "Je hoort waar klanten afhaken. Gratis, ook als je daarna niets doet." },
      { name: "Voorstel", body: "Wat we eerst bouwen, waarom, en een vast maandbedrag." },
      { name: "Bouwen", body: "In jouw eigen Klaviyo. Je ziet elke mail voordat hij live gaat." },
      { name: "Verbeteren", body: "Elke maand campagnes, tests en cijfers in gewone taal." },
    ],
  },
  about: {
    h2: ["Je praat met", "Thijmen."],
    p1: "Saint Agency is het bureau van Thijmen. Eén persoon met ervaring in e‑mailmarketing, die je shop bekijkt, je mails maakt en je vragen beantwoordt.",
    p2: "We werken voor Shopify-webshops die al verkopen en meer uit hun bestaande klanten willen halen. Alles staat in jouw eigen account en blijft van jou.",
  },
  faq: {
    h2: ["Goed om", "te weten."],
    items: [
      { q: "Wat kost het?", a: "Dat hangt af van je shop en van wat er al staat. Na de gratis analyse krijg je een voorstel met een vast maandbedrag. Je zit nergens aan vast voordat je ja zegt." },
      { q: "Ik heb nog geen Klaviyo. Kan dat?", a: "Ja. We zetten het account op jouw naam op, koppelen het aan Shopify en nemen je bestaande lijst mee." },
      { q: "Hoe snel merk ik er iets van?", a: "Automatische mails kunnen verkopen zodra ze live staan. Hoeveel dat is, hangt af van je bezoekers en je product. Daarom sturen we elke maand bij." },
      { q: "Vinden klanten al die mails niet irritant?", a: "Wel als ze te vaak komen en nergens over gaan. Daarom stoppen we met mailen naar mensen die niet meer openen." },
    ],
  },
  start: {
    h2: ["Zullen we eens", "meekijken?"],
    lead: "Vertel kort over je shop. Je hoort binnen twee werkdagen van ons.",
    toolLabel: "Met welk mailprogramma werk je nu?",
    tools: ["Klaviyo", "Shopify Email", "Mailchimp", "Een ander programma", "Nog geen"],
  },
};

export type Retention = typeof nl;

const en: Retention = {
  hero: {
    h1: ["Customers who", "come back."],
    bold: "Winning a new customer costs money. A shame if it stays at one order.",
    p1: "Saint Agency builds and runs email marketing for Shopify stores in Klaviyo. From the first welcome email to the moment someone orders again.",
    p2: "No stock templates and no account manager. You talk directly to the person who makes your emails.",
    cta: "Request a free audit",
    work: "See the work",
    how: "How it works",
  },
  why: {
    h2: ["A discount on Friday", "is not a plan."],
    lead: "We look at what someone bought, when they bought it and what they need now. That's what we make the email for.",
    list: ["Automated emails", "Campaigns and newsletters", "Copy and design", "Pop-ups and forms", "Groups by buying behaviour", "Testing and reporting"],
    card: "We don't send more email than needed. We send email people find useful.",
    cta: "Let's talk",
  },
  work: {
    h2: ["Emails you'd", "actually open."],
    lead: "Campaigns designed by Thijmen. Brand names are hidden. Click an email to see it in full.",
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
    lead: "No need to write a brief. We look at your store, your customers and what you send now. Then we bring the plan, and you approve what we make.",
    steps: [
      { name: "Audit", body: "You hear where customers drop off. Free, even if you do nothing after." },
      { name: "Proposal", body: "What we'd build first, why, and a fixed monthly fee." },
      { name: "Build", body: "In your own Klaviyo. You see every email before it goes live." },
      { name: "Improve", body: "Campaigns, tests and numbers in plain language, every month." },
    ],
  },
  about: {
    h2: ["You talk to", "Thijmen."],
    p1: "Saint Agency is Thijmen's agency. One person with experience in email marketing, who looks at your store, makes your emails and answers your questions.",
    p2: "We work for Shopify stores that already sell and want more from their existing customers. Everything sits in your own account and stays yours.",
  },
  faq: {
    h2: ["Good", "to know."],
    items: [
      { q: "What does it cost?", a: "That depends on your store and what's already in place. After the free audit you get a proposal with a fixed monthly fee. You're not committed to anything until you say yes." },
      { q: "I don't have Klaviyo yet. Is that OK?", a: "Yes. We set up the account in your name, connect it to Shopify and bring over your existing list." },
      { q: "How soon will I notice something?", a: "Automated emails can sell as soon as they're live. How much depends on your visitors and your product. That's why we adjust every month." },
      { q: "Won't customers find all those emails annoying?", a: "They will if emails come too often and say nothing. That's why we stop emailing people who no longer open." },
    ],
  },
  start: {
    h2: ["Shall we", "take a look?"],
    lead: "Tell us a bit about your store. You'll hear from us within two business days.",
    toolLabel: "Which email tool do you use now?",
    tools: ["Klaviyo", "Shopify Email", "Mailchimp", "Another tool", "None yet"],
  },
};

export const retention: Record<Lang, Retention> = { nl, en };
