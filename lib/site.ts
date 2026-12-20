// Centrale content van de site. Pas hier teksten, diensten en vragen aan.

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
  { href: "#wat-we-doen", label: "Wat we doen" },
  { href: "#werkwijze", label: "Werkwijze" },
  { href: "#vragen", label: "Vragen" },
];

// De tegels in het groene blok.
export const services = [
  "Welkomstreeks",
  "Verlaten winkelwagen",
  "Herhaalaankopen",
  "Win-back",
  "Campagnes en nieuwsbrieven",
  "Maandelijkse rapportage",
];

// De vier stappen onder "Werkwijze". `live` maakt de laatste stap groen.
export const steps = [
  { title: "Gratis analyse", body: "We kijken naar je shop en je mails, en laten zien waar omzet blijft liggen." },
  { title: "Wij schrijven alles", body: "Teksten, opmaak en timing. Je hoeft zelf niets aan te leveren." },
  { title: "Jij keurt goed", body: "Er gaat niets live zonder jouw akkoord." },
  { title: "Live en bijsturen", body: "De mails lopen vanzelf. Elke maand maken we ze beter.", live: true },
];

export const audience = {
  fit: [
    ["Je verkoopt al", "Tussen de €10.000 en €100.000 omzet per maand."],
    ["Shopify of WooCommerce", "We koppelen Klaviyo aan je shop, zodat de mails de juiste producten tonen."],
    ["Je wilt meer uit bestaande klanten", "Niet alleen nieuwe bezoekers kopen, maar ook de mensen die je al kent laten terugkomen."],
  ],
  noFit: [["Je zoekt alleen een losse nieuwsbrief", "Wij bouwen een systeem dat elke dag verkoopt, niet één mailing."]],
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

export const platforms = ["Shopify", "WooCommerce", "Anders"];
export const revenueOptions = ["Minder dan €10.000", "€10.000 tot €50.000", "€50.000 tot €100.000", "Meer dan €100.000"];
