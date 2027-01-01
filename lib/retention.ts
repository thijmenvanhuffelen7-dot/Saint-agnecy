// Teksten van de homepage (e-mail retention), per taal. Houd nl en en gelijk van opbouw.
// Koppen bestaan uit twee delen, die elk op een eigen regel kunnen staan.
import type { Lang } from "./i18n";
import { euro, prices } from "./prices";

const nl = {
  hero: {
    h1: ["Klanten die", "terugkomen."],
    p: "Wij maken en versturen de e‑mails van Shopify-webshops.",
    cta: "Gratis analyse aanvragen",
    work: "Bekijk portfolio",
    how: "Zo werkt het",
    window: "Voorbeeld, eigen ontwerp",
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
    lead: "Klik op een mail om hem helemaal te zien. Dit zijn eigen ontwerpen, niet gemaakt in opdracht van deze merken.",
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
      { name: "Analyse", body: "We bekijken je mails en je shop. Je krijgt gratis een korte video met wat je kunt verbeteren." },
      { name: "Voorstel", body: "Je krijgt een plan voor je flows en campagnes, met de prijs erbij." },
      { name: "Bouwen", body: "We werken in jouw Klaviyo. Er gaat niets weg zonder jouw akkoord." },
      { name: "Verbeteren", body: "Je krijgt elke maand nieuwe mails en de cijfers erbij." },
    ],
  },
  price: {
    h2: ["Wat", "het kost"],
    lead: "Dit zijn de prijzen voor je e-mail, exclusief btw.",
    plans: [
      {
        name: "Video-analyse",
        amount: "Gratis",
        unit: "",
        points: ["Een video van 3 tot 5 minuten", "De drie dingen die je de meeste omzet kosten", "Hoe je ze oplost"],
      },
      {
        name: "Flows bouwen",
        amount: euro(prices.flows, "nl"),
        unit: "eenmalig",
        points: ["Welkomstmail, verlaten winkelwagen en mails na de aankoop", "Tekst en ontwerp", "Klaargezet in jouw Klaviyo"],
      },
      {
        name: "Elke maand",
        amount: euro(prices.month, "nl"),
        unit: `per maand + ${prices.commission}% van je campagneomzet`,
        points: [`Maximaal ${prices.campaigns} campagnes per maand`, "Beheer en verbetering van je flows", "Elke maand de cijfers", "Geen commissie over je flows"],
      },
    ],
    calc: {
      title: "Reken je maand uit",
      label: "Omzet uit campagnes per maand",
      fixed: "Vast bedrag",
      commission: `${prices.commission}% commissie`,
      total: "Samen per maand",
      note: "Dit is een rekenvoorbeeld, geen belofte. We rekenen met de campagneomzet uit Klaviyo, zonder btw en retouren.",
    },
  },
  start: {
    h2: ["Vraag je", "analyse aan"],
    lead: "Je hoort binnen twee werkdagen van ons.",
    faq: [
      { q: "Wat kost het?", a: `De analyse is gratis. Flows bouwen kost eenmalig ${euro(prices.flows, "nl")}. Daarna betaal je ${euro(prices.month, "nl")} per maand plus ${prices.commission}% van je campagneomzet. Alles exclusief btw.` },
      { q: "Wat is campagneomzet?", a: "De omzet die Klaviyo koppelt aan de losse mails die we versturen, zoals een sale of een nieuwe collectie. Btw en retouren gaan eraf. Automatische mails (flows) tellen niet mee." },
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
    window: "Example, our own design",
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
    lead: "Click an email to see it in full. These are our own designs, not commissioned by these brands.",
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
      { name: "Audit", body: "We look at your emails and your store. You get a short free video with what you can improve." },
      { name: "Proposal", body: "You get a plan for your flows and campaigns, with the price." },
      { name: "Build", body: "We work in your Klaviyo. Nothing is sent without your approval." },
      { name: "Improve", body: "You get new emails every month, with the numbers." },
    ],
  },
  price: {
    h2: ["What", "it costs"],
    lead: "These are the prices for your email, excluding VAT.",
    plans: [
      {
        name: "Video audit",
        amount: "Free",
        unit: "",
        points: ["A video of 3 to 5 minutes", "The three things that cost you the most revenue", "How to fix them"],
      },
      {
        name: "Building flows",
        amount: euro(prices.flows, "en"),
        unit: "one time",
        points: ["Welcome email, abandoned cart and emails after the purchase", "Copy and design", "Set up in your Klaviyo"],
      },
      {
        name: "Every month",
        amount: euro(prices.month, "en"),
        unit: `per month + ${prices.commission}% of your campaign revenue`,
        points: [`Up to ${prices.campaigns} campaigns per month`, "Managing and improving your flows", "The numbers every month", "No commission on your flows"],
      },
    ],
    calc: {
      title: "Work out your month",
      label: "Campaign revenue per month",
      fixed: "Fixed fee",
      commission: `${prices.commission}% commission`,
      total: "Total per month",
      note: "This is an example, not a promise. We use the campaign revenue from Klaviyo, without VAT and returns.",
    },
  },
  start: {
    h2: ["Request", "your audit"],
    lead: "You'll hear from us within two business days.",
    faq: [
      { q: "What does it cost?", a: `The audit is free. Building flows costs ${euro(prices.flows, "en")} once. After that you pay ${euro(prices.month, "en")} per month plus ${prices.commission}% of your campaign revenue. All prices exclude VAT.` },
      { q: "What is campaign revenue?", a: "The revenue Klaviyo links to the one-off emails we send, such as a sale or a new collection. VAT and returns are taken off. Automated emails (flows) don't count." },
      { q: "Which email tool do you use?", a: "Klaviyo. If you use something else, tell us in the form." },
      { q: "What do you need from me?", a: "Access to your Shopify and Klaviyo, your logo and photos of your products." },
      { q: "Do I see an email before it's sent?", a: "Yes. Nothing is sent without your approval." },
    ],
    toolLabel: "Current email tool",
    tools: ["Klaviyo", "Shopify Email", "Mailchimp", "Another tool", "None yet"],
  },
};

export const retention: Record<Lang, Retention> = { nl, en };
