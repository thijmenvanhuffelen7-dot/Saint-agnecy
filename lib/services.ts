// Alle diensten (vakgebieden). Elke dienst krijgt een eigen pagina op /diensten/<slug>.

export type Service = {
  slug: string;
  cat: CategoryKey;
  title: string;
  short: string;
  intro: string;
  points: string[];
  fit: string;
};

export type CategoryKey = "ai" | "ads" | "shop" | "content";

export const categories: { key: CategoryKey; title: string; line: string; icon: string }[] = [
  { key: "ai", title: "AI & automatisering", line: "Minder handwerk. Meer inzicht en ruimte om te groeien.", icon: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" },
  { key: "ads", title: "Advertising", line: "Campagnes die opvallen en verkopen, op elk kanaal.", icon: "M4 19V9M10 19V5M16 19v-7M22 19H2" },
  { key: "shop", title: "Webshop & retentie", line: "Van een shop die overtuigt naar klanten die terugkomen.", icon: "M3 4h2l2.4 11h11L21 8H6.2M9 19.5h.01M17 19.5h.01" },
  { key: "content", title: "Content & social", line: "Een herkenbaar merk met content die blijft lopen.", icon: "M4 5h16v14H4zM10 9l5 3-5 3z" },
];

export const allServices: Service[] = [
  // ---------- AI & automatisering ----------
  {
    slug: "ai-automatisering",
    cat: "ai",
    title: "AI & bedrijfsautomatisering",
    short: "Terugkerend werk automatiseren met AI, workflows en koppelingen tussen je systemen.",
    intro:
      "Orders overzetten, klantvragen sorteren, cijfers bijwerken: veel werk komt elke week terug. Wij brengen die processen in kaart en automatiseren wat kan, met AI waar het iets toevoegt en met slimme koppelingen waar dat genoeg is.",
    points: ["Processen in kaart brengen en prioriteren", "Koppelingen tussen webshop, e-mail en administratie", "Workflows met AI voor tekst, sortering en samenvattingen", "Overdracht en uitleg, zodat je team ermee verder kan"],
    fit: "Voor webshops waar het team veel tijd kwijt is aan handwerk dat elke week hetzelfde is.",
  },
  {
    slug: "ai-agents",
    cat: "ai",
    title: "AI-agents & workflowbots",
    short: "Bots die rapportages, analyses en vaste taken voor je uitvoeren.",
    intro:
      "Een AI-agent pakt een concrete taak op en voert die stap voor stap uit, binnen grenzen die jij bepaalt. Denk aan een wekelijkse rapportage, het controleren van productdata of het voorbereiden van antwoorden.",
    points: ["Eén concrete use case als start", "Duidelijke grenzen en controlemomenten", "Koppeling met de tools die je al gebruikt", "Doorbouwen op wat werkt"],
    fit: "Voor teams met vaste taken die tijd kosten maar weinig opleveren.",
  },
  {
    slug: "chatbots",
    cat: "ai",
    title: "AI-chatbots",
    short: "Een chatbot voor klantvragen en productinformatie, die weet wanneer een mens het overneemt.",
    intro:
      "Veel klantvragen gaan over hetzelfde: levering, retouren, maten, voorraad. Een goed ingerichte AI-chatbot beantwoordt die vragen op basis van jouw eigen informatie, en geeft het door aan je team als het nodig is.",
    points: ["Antwoorden op basis van jouw bronnen", "Heldere grenzen: wat de bot wel en niet doet", "Overdracht naar een medewerker", "Inzicht in welke vragen het vaakst terugkomen"],
    fit: "Voor webshops met veel terugkerende klantvragen.",
  },
  {
    slug: "dashboards",
    cat: "ai",
    title: "Dashboards & AI-analyses",
    short: "Je webshop-, advertentie- en e-mailcijfers in één helder dashboard.",
    intro:
      "Omzet in Shopify, kosten in Meta, resultaten in Klaviyo: de cijfers staan overal behalve op één plek. Wij brengen ze samen in een dashboard dat je echt gebruikt, met analyses die laten zien waar je moet bijsturen.",
    points: ["Eén plek voor shop, ads en e-mail", "Duidelijke definities: wat telt als resultaat", "Automatisch bijgewerkt", "Analyses in gewone taal"],
    fit: "Voor ondernemers die keuzes willen maken op cijfers in plaats van gevoel.",
  },
  // ---------- Advertising ----------
  {
    slug: "google-ads",
    cat: "ads",
    title: "Google Ads",
    short: "Gevonden worden door mensen die al zoeken naar wat jij verkoopt.",
    intro:
      "Bij Google zoekt je klant al. Wij zorgen dat je daar in beeld komt met de juiste producten: van productfeed en Shopping-campagnes tot zoekcampagnes en de pagina waar mensen op landen.",
    points: ["Productfeed en Shopping-campagnes", "Zoekcampagnes op de juiste zoekwoorden", "Aansluiting tussen advertentie en landingspagina", "Maandelijks bijsturen op rendement"],
    fit: "Voor webshops met producten waar actief naar gezocht wordt.",
  },
  {
    slug: "meta-ads",
    cat: "ads",
    title: "Meta Ads",
    short: "Campagnes op Instagram en Facebook die je merk laten opvallen én verkopen.",
    intro:
      "Op Instagram en Facebook moet je eerst opvallen voordat iemand koopt. Wij bedenken de invalshoeken, maken of regelen de creatives, zetten de campagnes op en testen wat werkt.",
    points: ["Creatieve invalshoeken en advertentieconcepten", "Campagnestructuur die schaalbaar is", "Testen van boodschap, beeld en doelgroep", "Heldere rapportage over wat het oplevert"],
    fit: "Voor merken met een product dat goed in beeld te brengen is.",
  },
  {
    slug: "tiktok-ads",
    cat: "ads",
    title: "TikTok Ads",
    short: "Video-advertenties met hooks die werken op TikTok.",
    intro:
      "TikTok vraagt om een eigen aanpak: snel, echt en native. Wij combineren sterke hooks en videoformats met een campagne-opzet die verkeer naar je webshop stuurt.",
    points: ["Hooks en videoformats voor TikTok", "Spark Ads met creators", "Campagne-opzet en meting", "Een webshop die aansluit na de klik"],
    fit: "Voor merken die een jongere doelgroep willen bereiken.",
  },
  {
    slug: "snapchat-ads",
    cat: "ads",
    title: "Snapchat Ads",
    short: "Verticale advertenties voor een jonge, mobiele doelgroep.",
    intro:
      "Snapchat bereikt een doelgroep die je op andere kanalen lastig vindt. Wij zetten campagnes op met verticale creatives en een mobiele landingspagina die aansluit.",
    points: ["Doelgroep en kanaalrol bepalen", "Verticale creatives", "Mobiele landingspagina", "Meting en evaluatie"],
    fit: "Voor merken met een doelgroep onder de 30.",
  },
  {
    slug: "pinterest-ads",
    cat: "ads",
    title: "Pinterest Ads",
    short: "Advertenties op het moment dat mensen inspiratie zoeken.",
    intro:
      "Op Pinterest zijn mensen aan het plannen en verzamelen. Dat maakt het sterk voor mode, interieur, beauty en cadeaus. Wij koppelen je productcatalogus en maken campagnes die inspireren.",
    points: ["Productcatalogus koppelen", "Creatives die passen bij Pinterest", "Campagnes rond seizoenen en momenten", "Evaluatie per product en thema"],
    fit: "Voor merken in mode, interieur, beauty en lifestyle.",
  },
  // ---------- Webshop & retentie ----------
  {
    slug: "cro-optimalisatie",
    cat: "shop",
    title: "CRO & conversieoptimalisatie",
    short: "Meer bestellingen uit de bezoekers die je al hebt.",
    intro:
      "Meer verkeer kopen is duur. Vaak zit er meer winst in de shop zelf: productpagina's die twijfel wegnemen, een kortere route naar de checkout en minder afhakers. Wij zoeken de frictie op en testen verbeteringen.",
    points: ["Analyse van gedrag en afhakers", "Productpagina's die overtuigen", "Een snellere route naar de checkout", "Hypotheses testen met data"],
    fit: "Voor webshops met verkeer, maar een conversie die beter kan.",
  },
  {
    slug: "webshop-bouwen",
    cat: "shop",
    title: "Webshop bouwen",
    short: "Een Shopify-webshop die net zo goed verkoopt als hij eruitziet.",
    intro:
      "Een webshop is je etalage en je kassa tegelijk. Wij bouwen shops op Shopify die je merk laten zien, snel laden en de klant zonder gedoe naar de checkout brengen.",
    points: ["Ontwerp in jouw huisstijl", "Bouw en inrichting in Shopify", "Koppelingen met e-mail, ads en betalen", "Uitleg zodat je zelf kunt beheren"],
    fit: "Voor merken die starten of toe zijn aan een nieuwe shop.",
  },
  {
    slug: "email-marketing",
    cat: "shop",
    title: "E-mailmarketing & automation",
    short: "Welkomstmails, verlaten winkelwagens en herhaalaankopen die automatisch verkopen.",
    intro:
      "De eerste aankoop is pas het begin. Wij bouwen en beheren de e-mails in Klaviyo die elke dag verkopen: een welkomstreeks, herinneringen bij een verlaten winkelwagen, mails na de aankoop en campagnes met een echte reden om te openen.",
    points: ["Welkomstreeks voor nieuwe inschrijvers", "Verlaten winkelwagen en bekeken producten", "Herhaalaankopen en win-back", "Campagnes en nieuwsbrieven in jouw toon"],
    fit: "Voor webshops met €10.000 tot €100.000 omzet per maand.",
  },
  // ---------- Content & social ----------
  {
    slug: "social-media-beheer",
    cat: "content",
    title: "Social media beheer",
    short: "Een vaste planning en content die bij je merk past.",
    intro:
      "Social media werkt als je het volhoudt. Wij maken een planning, maken of regelen de content en houden je kanalen actief, zodat je merk zichtbaar blijft zonder dat jij er elke dag mee bezig bent.",
    points: ["Contentplanning per maand", "Posts, reels en stories", "Toon en stijl die bij je merk passen", "Maandelijks overzicht van wat werkt"],
    fit: "Voor merken die zichtbaar willen blijven maar er zelf geen tijd voor hebben.",
  },
  {
    slug: "ugc-creators",
    cat: "content",
    title: "UGC creators & content",
    short: "Echte creators die content maken voor je advertenties en socials.",
    intro:
      "Content van echte mensen voelt eerlijker en werkt vaak beter in advertenties. Wij zoeken creators die bij je merk passen, briefen ze en zorgen dat de content bruikbaar is voor ads en social.",
    points: ["Creators kiezen die bij je merk passen", "Briefing met hooks en invalshoeken", "Content geschikt voor ads en organisch", "Rechten en afspraken goed geregeld"],
    fit: "Voor merken die meer en betere content nodig hebben voor hun ads.",
  },
];

export const byCat = (k: CategoryKey) => allServices.filter((s) => s.cat === k);
export const getService = (slug: string) => allServices.find((s) => s.slug === slug);
