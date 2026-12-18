// Centrale content van de site. Pas hier teksten, diensten en cases aan.

export const site = {
  name: "Saint Agency",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://saintagency.nl",
  email: "thijmen@saintagency.nl",
  instagram: "saint.agency",
  instagramUrl: "https://instagram.com/saint.agency",
  kvk: "97815845",
  btw: "NL005289760B27",
  description:
    "Saint Agency is een e-mailmarketingbureau voor webshops. Wij bouwen en beheren de e-mails die automatisch verkopen: welkomstmails, verlaten winkelwagens en herhaalaankopen.",
};

export const nav = [
  { href: "/diensten", label: "Wat we doen" },
  { href: "/#werkwijze", label: "Werkwijze" },
  { href: "/contact", label: "Contact" },
];

// Loopt als band over de homepage.
export const marquee = [
  "Welkomstmails",
  "Verlaten winkelwagen",
  "Herhaalaankopen",
  "Nieuwsbrieven",
  "Shopify",
  "WooCommerce",
  "Klaviyo",
];

export const services = [
  {
    slug: "welkomstreeks",
    number: "01",
    title: "Welkomstreeks",
    short: "Nieuwe inschrijvers krijgen meteen de juiste mails. Zo kopen ze sneller, in plaats van je kortingscode te vergeten.",
    body: "Iemand laat z’n e-mailadres achter voor een korting of een account. Daarna blijft het vaak stil. Wij zetten een reeks klaar die je shop voorstelt, vertrouwen opbouwt en de eerste bestelling dichterbij brengt. Jij hoeft die mails niet elke week opnieuw te versturen: ze gaan vanzelf, bij elke nieuwe inschrijver.",
    points: ["Eerste mail direct na inschrijving", "Je shop en bestsellers laten zien", "Herinnering als iemand nog niet koopt", "Afgestemd op jouw toon en aanbod"],
  },
  {
    slug: "verlaten-winkelwagen",
    number: "02",
    title: "Verlaten winkelwagen",
    short: "Wie iets in de winkelwagen laat liggen, krijgt een herinnering. Vaak is dat het duwtje dat nog ontbrak.",
    body: "Veel bezoekers zijn bijna klaar met bestellen en haken dan toch af. Wij zetten mails klaar die ze terughalen: het product dat ze bekeken, een korte herinnering, en als het nodig is een extra zetje. Zo haal je omzet terug die anders blijft liggen.",
    points: ["Herinnering na een verlaten winkelwagen", "Ook als iemand een product bekeek zonder te bestellen", "Duidelijke link terug naar de kassa", "Teksten die bij je shop passen"],
  },
  {
    slug: "herhaalaankopen",
    number: "03",
    title: "Herhaalaankopen en win-back",
    short: "Klanten die al kochten, zijn je goedkoopste omzet. Wij zorgen dat ze terugkomen, ook als ze een tijd stil zijn.",
    body: "Na de eerste bestelling stopt het contact vaak. Zonde, want iemand die je al kent, koopt makkelijker opnieuw. Wij zetten mails klaar voor een tweede bestelling, een aanvulling op wat iemand al kocht, en een laatste poging als een klant lang niets meer heeft gedaan.",
    points: ["Mail na de eerste bestelling", "Herinnering als het tijd is om opnieuw te kopen", "Win-back voor klanten die stil zijn gevallen", "Gericht op klanten die je al hebt"],
  },
];

export const campaigns = {
  slug: "campagnes",
  number: "04",
  title: "Campagnes en nieuwsbrieven",
  short: "Naast de automatische mails sturen we ook gewone mailings: nieuwe producten, acties en nieuws. Zodat je lijst blijft kopen, niet alleen blijft bestaan.",
  body: "Automatische mails doen het werk op de achtergrond. Campagnes gebruik je als je iets te vertellen hebt: een nieuw product, een seizoensactie, een restock. Wij schrijven, zetten klaar en versturen. Jij keurt goed voordat er iets de deur uit gaat.",
  points: ["Nieuwsbrieven in jouw toon", "Acties en lanceringen", "Planning per maand", "Altijd eerst jouw akkoord"],
};

export const processSteps = [
  {
    number: "01",
    title: "Gratis analyse",
    body: "We kijken naar je shop, je huidige mails en waar omzet blijft liggen. Daarna krijg je een helder beeld van wat e-mail voor jou kan opleveren.",
  },
  {
    number: "02",
    title: "Wij bouwen de mails in Klaviyo",
    body: "We schrijven de teksten, zetten de automatische mails klaar en koppelen alles aan je shop. Jij keurt goed voordat er iets live gaat.",
  },
  {
    number: "03",
    title: "Maandelijks bijsturen",
    body: "Elke maand kijken we wat de mails opleveren, verbeteren we wat beter kan en laten we je in gewone taal zien wat het heeft opgebracht.",
  },
];

export const audience = {
  title: "Voor webshops die al verkopen",
  intro:
    "We werken met webshops die tussen de €10.000 en €100.000 per maand omzetten, op Shopify of WooCommerce. Groot genoeg om e-mail serieus te laten werken. Klein genoeg om het zelf niet allemaal bij te houden.",
  points: [
    ["Omzet", "€10.000 tot €100.000 per maand"],
    ["Platform", "Shopify of WooCommerce"],
    ["Wat je wilt", "Meer omzet uit klanten die je al hebt"],
    ["Wat je niet wilt", "Zelf elke week mails in elkaar zetten"],
  ],
};

export const faqs = [
  {
    q: "Wat kost het?",
    a: "Dat hangt af van je shop en van wat er nu al staat. Na de gratis analyse krijg je een helder voorstel met een vast maandbedrag. Geen verrassingen achteraf, en je zit nergens aan vast voordat je ja zegt.",
  },
  {
    q: "Hoe snel zie ik resultaat?",
    a: "De automatische mails kunnen verkopen zodra ze live staan. Het bouwen duurt meestal een paar weken, afhankelijk van je shop en hoe snel jij teksten kunt goedkeuren. Daarna sturen we elke maand bij, zodat de omzet uit e-mail blijft groeien.",
  },
  {
    q: "Welke tools gebruiken jullie?",
    a: "We werken in Klaviyo. Dat koppelen we aan Shopify of WooCommerce, zodat de mails de juiste producten en klanten zien. Heb je al een Klaviyo-account, dan werken we daarin verder. Heb je dat nog niet, dan helpen we je op weg.",
  },
  {
    q: "Moet ik zelf iets doen?",
    a: "Je geeft ons toegang tot je shop en tot Klaviyo, en je keurt de teksten goed. Het schrijven, bouwen, koppelen en bijhouden doen wij. Je hoeft zelf geen mails in elkaar te zetten.",
  },
];

export const analysisFields = [
  { name: "naam", label: "Naam", required: true },
  { name: "email", label: "E-mailadres", type: "email" as const, required: true },
  { name: "webshop", label: "Link naar je webshop", type: "url" as const, required: true },
  {
    name: "platform",
    label: "Waar draait je shop op?",
    type: "select" as const,
    required: true,
    options: ["Shopify", "WooCommerce", "Anders"],
  },
  {
    name: "omzet",
    label: "Omzet per maand",
    type: "select" as const,
    required: true,
    full: true,
    options: ["Minder dan €10.000", "€10.000 – €50.000", "€50.000 – €100.000", "Meer dan €100.000"],
  },
  { name: "bericht", label: "Wil je nog iets kwijt?", type: "textarea" as const },
];

// Cases. Zet hier je echte werk neer. Een afbeelding is optioneel:
// zet een foto (4:5) in public/cases/ en vul `image` in, bijvoorbeeld "/cases/naam.jpg".
export type Case = { client: string; title: string; tag: string; year: string; image?: string };

// Zolang deze lijst leeg is, toont de homepage een placeholder voor de eerste case.
// Voorbeeld:
// { client: "Shopnaam", title: "Meer omzet uit bestaande klanten", tag: "E-mailmarketing", year: "2026", image: "/cases/shopnaam.jpg" },
export const cases: Case[] = [];

// Zet hier een echte quote van een klant (met toestemming). Laat `text` leeg om het blok te verbergen.
export const quote = {
  text: "",
  author: "",
  role: "",
};
