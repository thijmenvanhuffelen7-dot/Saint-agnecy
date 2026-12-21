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
  { href: "#klantreis", label: "Klantreis" },
  { href: "#over", label: "Over ons" },
  { href: "#vragen", label: "Vragen" },
];

// De drie kaarten onder "Wat we doen".
export const services = [
  {
    key: "welkom",
    title: "Welkomstreeks",
    body: "Nieuwe inschrijvers krijgen meteen de juiste mails, zodat ze sneller hun eerste bestelling doen.",
    tags: ["Klaviyo", "Pop-up", "Eerste aankoop"],
    points: ["Eerste mail direct na inschrijving", "Je shop en bestsellers in beeld", "Herinnering als iemand nog niet koopt"],
  },
  {
    key: "winkelwagen",
    title: "Verlaten winkelwagen",
    body: "Wie iets laat liggen, krijgt een herinnering. Vaak is dat precies het duwtje dat nog ontbrak.",
    tags: ["Checkout", "Bekeken producten", "Timing"],
    points: ["Herinnering na een verlaten winkelwagen", "Ook bij bekeken producten", "Directe link terug naar de kassa"],
  },
  {
    key: "herhaal",
    title: "Herhaalaankopen",
    body: "Klanten die al kochten, zijn je goedkoopste omzet. Wij zorgen dat ze terugkomen.",
    tags: ["Post-purchase", "Win-back", "Segmenten"],
    points: ["Mail na de eerste bestelling", "Herinnering als het tijd is om opnieuw te kopen", "Win-back voor klanten die stil zijn gevallen"],
  },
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
  { kicker: "02 — BOUWEN", title: "Dan bouwen.", body: "Wij schrijven en bouwen de mails in Klaviyo. Jij keurt goed voordat er iets live gaat." },
  { kicker: "03 — BIJSTUREN", title: "Elke maand beter.", body: "We meten wat werkt, verbeteren de rest en laten in gewone taal zien wat het opleverde." },
];

export const fit = [
  { title: "Je webshop verkoopt al", body: "Tussen de €10.000 en €100.000 omzet per maand, op Shopify of WooCommerce." },
  { title: "Je wilt meer uit bestaande klanten", body: "Niet alleen nieuwe bezoekers kopen, maar ook de mensen die je al kent laten terugkomen." },
  { title: "Je hebt geen tijd om het zelf te doen", body: "Wij schrijven, bouwen en houden het bij. Jij keurt alleen goed." },
];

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
