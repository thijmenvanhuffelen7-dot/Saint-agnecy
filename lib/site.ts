// Centrale content van de site. Pas hier teksten, merken en cases aan.
// LET OP: merknamen, cases en de klantquote hieronder zijn voorbeeldinhoud.
// Vervang ze door echte klanten (met hun toestemming) voordat je live gaat.

export const site = {
  name: "Saint Agency",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://saintagency.nl",
  email: "thijmen@saintagency.nl",
  instagram: "saint.agency",
  instagramUrl: "https://instagram.com/saint.agency",
  description:
    "Saint Agency is een influencer- en PR-bureau uit Nederland. Wij verbinden merken met de juiste creators en maken campagnes die blijven hangen.",
};

export const nav = [
  { href: "/diensten", label: "Diensten" },
  { href: "/voor-creators", label: "Voor creators" },
  { href: "/contact", label: "Contact" },
];

export const brands = [
  "Maison Veld",
  "Nordlicht",
  "Atelier Roux",
  "Halcyon",
  "Studio Oker",
  "Vanta",
  "Lumen & Co",
  "Obsidian",
];

export const services = [
  {
    slug: "influencer-campagnes",
    number: "01",
    title: "Influencer campagnes",
    short: "Van concept tot rapportage. Campagnes die voelen als cultuur, niet als reclame.",
    body: "We bedenken het idee, schrijven de brief, regelen de contracten en sturen de uitvoering tot in detail. Elke campagne krijgt heldere doelen en een eerlijke rapportage achteraf: bereik, engagement en wat het je merk echt heeft opgeleverd.",
    points: ["Campagneconcept en strategie", "Briefing en contractering", "Planning en contentcontrole", "Rapportage en inzichten"],
  },
  {
    slug: "creator-matching",
    number: "02",
    title: "Creator matching",
    short: "De juiste stem voor je merk. Gekozen op smaak, data en geloofwaardigheid.",
    body: "Volgers zeggen weinig. Wij kijken naar publiek, toon, esthetiek en of een creator jouw merk geloofwaardig kan dragen. Je krijgt een korte, scherpe selectie met onderbouwing in plaats van een eindeloze lijst.",
    points: ["Publieksanalyse", "Esthetische fit", "Shortlist met onderbouwing", "Langlopende ambassadeurs"],
  },
  {
    slug: "pr-en-media",
    number: "03",
    title: "PR en media",
    short: "Het juiste verhaal bij de juiste redactie. Aandacht die je niet kunt kopen.",
    body: "We vertalen je merk naar een verhaal dat journalisten willen vertellen. Van persmomenten en seeding tot interviews en events: we zorgen dat je merk op de plekken verschijnt die ertoe doen.",
    points: ["Persstrategie en verhaallijn", "Product seeding", "Media-relaties", "Events en lanceringen"],
  },
  {
    slug: "contentproductie",
    number: "04",
    title: "Contentproductie",
    short: "Beeld met smaak. Gemaakt voor social, klaar voor elk kanaal.",
    body: "Van shoot tot short-form video. We produceren content die past bij je merk en presteert op het platform, met creators of met ons eigen team. Alles in één lijn, zonder concessies aan kwaliteit.",
    points: ["Fotografie en video", "Short-form voor TikTok en Reels", "Art direction", "Usage rights en whitelisting"],
  },
];

export const cases = [
  {
    client: "Maison Veld",
    title: "Een zomercollectie die uitverkocht in 9 dagen",
    tag: "Influencer campagne",
    image: "/cases/case-1.jpg",
    stat: "9 dagen",
  },
  {
    client: "Nordlicht",
    title: "2,4 miljoen views met twaalf creators",
    tag: "Creator matching",
    image: "/cases/case-2.jpg",
    stat: "2,4M",
  },
  {
    client: "Atelier Roux",
    title: "Van onbekend naar de Volkskrant in één seizoen",
    tag: "PR en media",
    image: "/cases/case-3.jpg",
    stat: "38 publicaties",
  },
  {
    client: "Halcyon",
    title: "Een merkfilm gemaakt voor de feed",
    tag: "Contentproductie",
    image: "/cases/case-4.jpg",
    stat: "+310% engagement",
  },
];

export const quote = {
  text: "Saint begreep ons merk sneller dan wij het zelf konden uitleggen. Geen ruis, alleen resultaat.",
  author: "Sophie de Wit",
  role: "Head of Brand, Maison Veld",
};
