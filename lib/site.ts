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
    "Saint Agency helpt webshops groeien: advertising op Meta, Google en TikTok, webshops en conversie, e-mailmarketing, content en AI-automatisering. Van eerste klik tot vaste klant.",
};

export const nav = [
  { href: "#klantreis", label: "Klantreis" },
  { href: "#over", label: "Over ons" },
  { href: "#vragen", label: "Vragen" },
];

// De tabs in "Klantreis".
export const journey = [
  {
    label: "01 Inschrijven",
    kicker: "INSCHRIJVEN / 01",
    title: "De eerste indruk telt dubbel.",
    body: "Iemand laat z’n e-mailadres achter. Dat is het moment waarop interesse het grootst is. De welkomstreeks stelt je shop voor, bouwt vertrouwen op en brengt de eerste bestelling dichterbij.",
    points: ["Direct een mail na inschrijving", "Je verhaal en je bestsellers", "Een zetje als het stil blijft"],
    flow: ["Inschrijving", "Welkom", "Eerste order"],
    dark: ["Van bezoeker.", "Naar eerste klant."],
  },
  {
    label: "02 Twijfelen",
    kicker: "TWIJFELEN / 02",
    title: "Bijna gekocht is nog niet gekocht.",
    body: "Een volle winkelwagen, en dan toch weg. Met een paar goed getimede mails haal je die mensen terug, met het product dat ze al wilden hebben.",
    points: ["Herinnering met het juiste product", "Slimme timing, geen spam", "Directe weg naar de checkout"],
    flow: ["Winkelwagen", "Herinnering", "Checkout"],
    dark: ["Van twijfel.", "Naar bestelling."],
  },
  {
    label: "03 Terugkomen",
    kicker: "TERUGKOMEN / 03",
    title: "De eerste bestelling is pas het begin.",
    body: "Na de aankoop begint de relatie. Met de juiste mails op het juiste moment komt een klant terug voor een tweede, derde en vierde bestelling.",
    points: ["Bedankt en verwachting na de aankoop", "Herinnering als het tijd is om opnieuw te kopen", "Win-back als iemand stil valt"],
    flow: ["Aankoop", "Relatie", "Terugkeer"],
    dark: ["Van eerste order.", "Naar vaste klant."],
  },
];

export const steps = [
  { kicker: "01 — ANALYSE", title: "Eerst kijken.", body: "We duiken in je shop, je mails en je cijfers. Waar blijft omzet liggen?" },
  { kicker: "02 — BOUWEN", title: "Dan bouwen.", body: "Campagnes, mails, je shop of een automatisering: wij bouwen het. Jij keurt goed voordat er iets live gaat." },
  { kicker: "03 — BIJSTUREN", title: "Elke maand beter.", body: "We meten wat werkt, verbeteren de rest en laten in gewone taal zien wat het opleverde." },
];

export const fit = [
  { title: "Je webshop verkoopt al", body: "Tussen de €10.000 en €100.000 omzet per maand, op Shopify." },
  { title: "Je wilt groeien zonder tien losse partijen", body: "Ads, shop, e-mail en content die op elkaar aansluiten, met één aanspreekpunt." },
  { title: "Je hebt geen tijd om het zelf te doen", body: "Wij bedenken, bouwen en houden het bij. Jij keurt alleen goed." },
];

export const faqs = [
  {
    q: "Wat kost het?",
    a: "Dat hangt af van je shop en van wat er nu al staat. Na de gratis analyse krijg je een helder voorstel met een vast maandbedrag. Geen verrassingen achteraf, en je zit nergens aan vast voordat je ja zegt.",
  },
  {
    q: "Hoe snel zie ik resultaat?",
    a: "Dat verschilt per dienst. Advertenties en automatische mails kunnen verkopen zodra ze live staan; een nieuwe webshop of een automatisering kost een paar weken bouwtijd. Daarna sturen we elke maand bij.",
  },
  {
    q: "Kunnen we met één dienst starten?",
    a: "Ja. Veel klanten beginnen met één onderdeel, bijvoorbeeld e-mail of Meta Ads. Vanuit de gratis analyse adviseren we waar de grootste kans ligt, en daarna kun je altijd uitbreiden.",
  },
  {
    q: "Welke tools gebruiken jullie?",
    a: "Shopify voor je shop, Klaviyo voor e-mail, Meta, Google, TikTok, Snapchat en Pinterest voor advertising, en waar het helpt AI-tools en automatiseringen. Heb je al accounts, dan werken we daarin verder.",
  },
  {
    q: "Moet ik zelf iets doen?",
    a: "Je geeft ons toegang tot de accounts die nodig zijn en je keurt goed wat we maken. Het bedenken, bouwen, koppelen en bijhouden doen wij.",
  },
];

export const platforms = ["Shopify", "Ander platform (overstappen naar Shopify)", "Nog geen webshop"];
export const revenueOptions = ["Minder dan €10.000", "€10.000 tot €50.000", "€50.000 tot €100.000", "Meer dan €100.000"];
