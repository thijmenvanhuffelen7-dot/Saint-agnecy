// Alle diensten (vakgebieden), in het Nederlands en Engels.
// Elke dienst krijgt een eigen pagina op /diensten/<slug> en /en/services/<slug>.
import type { Lang } from "./i18n";

export type CategoryKey = "ai" | "ads" | "shop" | "content";
type Text = { title: string; short: string; intro: string; points: string[]; fit: string };
export type Service = { slug: string; cat: CategoryKey; nl: Text; en: Text };

export const categories: { key: CategoryKey; icon: string; nl: { title: string; line: string }; en: { title: string; line: string } }[] = [
  {
    key: "ai",
    icon: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6",
    nl: { title: "AI & automatisering", line: "Minder handwerk. Meer inzicht en ruimte om te groeien." },
    en: { title: "AI & automation", line: "Less busywork. More insight and room to grow." },
  },
  {
    key: "ads",
    icon: "M4 19V9M10 19V5M16 19v-7M22 19H2",
    nl: { title: "Advertising", line: "Campagnes die opvallen en verkopen, op elk kanaal." },
    en: { title: "Advertising", line: "Campaigns that stand out and sell, on every channel." },
  },
  {
    key: "shop",
    icon: "M3 4h2l2.4 11h11L21 8H6.2M9 19.5h.01M17 19.5h.01",
    nl: { title: "Webshop & retentie", line: "Van een shop die overtuigt naar klanten die terugkomen." },
    en: { title: "Store & retention", line: "From a store that converts to customers who return." },
  },
  {
    key: "content",
    icon: "M4 5h16v14H4zM10 9l5 3-5 3z",
    nl: { title: "Content & social", line: "Een herkenbaar merk met content die blijft lopen." },
    en: { title: "Content & social", line: "A recognisable brand with content that keeps flowing." },
  },
];

export const allServices: Service[] = [
  {
    slug: "ai-automatisering",
    cat: "ai",
    nl: {
      title: "AI & bedrijfsautomatisering",
      short: "Terugkerend werk automatiseren met AI, workflows en koppelingen tussen je systemen.",
      intro: "Orders overzetten, klantvragen sorteren, cijfers bijwerken: veel werk komt elke week terug. Wij brengen die processen in kaart en automatiseren wat kan, met AI waar het iets toevoegt en met slimme koppelingen waar dat genoeg is.",
      points: ["Processen in kaart brengen en prioriteren", "Koppelingen tussen webshop, e-mail en administratie", "Workflows met AI voor tekst, sortering en samenvattingen", "Overdracht en uitleg, zodat je team ermee verder kan"],
      fit: "Voor webshops waar het team veel tijd kwijt is aan handwerk dat elke week hetzelfde is.",
    },
    en: {
      title: "AI & business automation",
      short: "Automate recurring work with AI, workflows and connections between your systems.",
      intro: "Moving orders around, sorting customer questions, updating numbers: a lot of work comes back every week. We map those processes and automate what we can, with AI where it adds something and with smart integrations where that's enough.",
      points: ["Mapping and prioritising processes", "Integrations between store, email and admin", "AI workflows for copy, sorting and summaries", "Handover and explanation, so your team can run with it"],
      fit: "For stores where the team loses a lot of time on manual work that's the same every week.",
    },
  },
  {
    slug: "ai-agents",
    cat: "ai",
    nl: {
      title: "AI-agents & workflowbots",
      short: "Bots die rapportages, analyses en vaste taken voor je uitvoeren.",
      intro: "Een AI-agent pakt een concrete taak op en voert die stap voor stap uit, binnen grenzen die jij bepaalt. Denk aan een wekelijkse rapportage, het controleren van productdata of het voorbereiden van antwoorden.",
      points: ["Eén concrete use case als start", "Duidelijke grenzen en controlemomenten", "Koppeling met de tools die je al gebruikt", "Doorbouwen op wat werkt"],
      fit: "Voor teams met vaste taken die tijd kosten maar weinig opleveren.",
    },
    en: {
      title: "AI agents & workflow bots",
      short: "Bots that handle reports, analyses and recurring tasks for you.",
      intro: "An AI agent picks up a specific task and carries it out step by step, within limits you set. Think of a weekly report, checking product data or preparing replies.",
      points: ["One concrete use case to start", "Clear limits and review moments", "Connected to the tools you already use", "Building on what works"],
      fit: "For teams with recurring tasks that take time but add little value.",
    },
  },
  {
    slug: "chatbots",
    cat: "ai",
    nl: {
      title: "AI-chatbots",
      short: "Een chatbot voor klantvragen en productinformatie, die weet wanneer een mens het overneemt.",
      intro: "Veel klantvragen gaan over hetzelfde: levering, retouren, maten, voorraad. Een goed ingerichte AI-chatbot beantwoordt die vragen op basis van jouw eigen informatie, en geeft het door aan je team als het nodig is.",
      points: ["Antwoorden op basis van jouw bronnen", "Heldere grenzen: wat de bot wel en niet doet", "Overdracht naar een medewerker", "Inzicht in welke vragen het vaakst terugkomen"],
      fit: "Voor webshops met veel terugkerende klantvragen.",
    },
    en: {
      title: "AI chatbots",
      short: "A chatbot for customer questions and product info that knows when a human should take over.",
      intro: "Many customer questions are about the same things: delivery, returns, sizes, stock. A well-configured AI chatbot answers them based on your own information, and hands over to your team when needed.",
      points: ["Answers based on your own sources", "Clear limits: what the bot does and doesn't do", "Handover to a team member", "Insight into the most common questions"],
      fit: "For stores with lots of recurring customer questions.",
    },
  },
  {
    slug: "dashboards",
    cat: "ai",
    nl: {
      title: "Dashboards & AI-analyses",
      short: "Je webshop-, advertentie- en e-mailcijfers in één helder dashboard.",
      intro: "Omzet in Shopify, kosten in Meta, resultaten in Klaviyo: de cijfers staan overal behalve op één plek. Wij brengen ze samen in een dashboard dat je echt gebruikt, met analyses die laten zien waar je moet bijsturen.",
      points: ["Eén plek voor shop, ads en e-mail", "Duidelijke definities: wat telt als resultaat", "Automatisch bijgewerkt", "Analyses in gewone taal"],
      fit: "Voor ondernemers die keuzes willen maken op cijfers in plaats van gevoel.",
    },
    en: {
      title: "Dashboards & AI analyses",
      short: "Your store, ad and email numbers in one clear dashboard.",
      intro: "Revenue in Shopify, spend in Meta, results in Klaviyo: the numbers are everywhere except in one place. We bring them together in a dashboard you'll actually use, with analyses that show where to adjust.",
      points: ["One place for store, ads and email", "Clear definitions: what counts as a result", "Updated automatically", "Analyses in plain language"],
      fit: "For founders who want to make decisions based on numbers, not gut feeling.",
    },
  },
  {
    slug: "google-ads",
    cat: "ads",
    nl: {
      title: "Google Ads",
      short: "Gevonden worden door mensen die al zoeken naar wat jij verkoopt.",
      intro: "Bij Google zoekt je klant al. Wij zorgen dat je daar in beeld komt met de juiste producten: van productfeed en Shopping-campagnes tot zoekcampagnes en de pagina waar mensen op landen.",
      points: ["Productfeed en Shopping-campagnes", "Zoekcampagnes op de juiste zoekwoorden", "Aansluiting tussen advertentie en landingspagina", "Maandelijks bijsturen op rendement"],
      fit: "Voor webshops met producten waar actief naar gezocht wordt.",
    },
    en: {
      title: "Google Ads",
      short: "Get found by people already searching for what you sell.",
      intro: "On Google, your customer is already searching. We make sure you show up there with the right products: from product feed and Shopping campaigns to search campaigns and the page people land on.",
      points: ["Product feed and Shopping campaigns", "Search campaigns on the right keywords", "Ads that match the landing page", "Monthly optimisation for return"],
      fit: "For stores with products people actively search for.",
    },
  },
  {
    slug: "meta-ads",
    cat: "ads",
    nl: {
      title: "Meta Ads",
      short: "Campagnes op Instagram en Facebook die je merk laten opvallen én verkopen.",
      intro: "Op Instagram en Facebook moet je eerst opvallen voordat iemand koopt. Wij bedenken de invalshoeken, maken of regelen de creatives, zetten de campagnes op en testen wat werkt.",
      points: ["Creatieve invalshoeken en advertentieconcepten", "Campagnestructuur die schaalbaar is", "Testen van boodschap, beeld en doelgroep", "Heldere rapportage over wat het oplevert"],
      fit: "Voor merken met een product dat goed in beeld te brengen is.",
    },
    en: {
      title: "Meta Ads",
      short: "Instagram and Facebook campaigns that make your brand stand out and sell.",
      intro: "On Instagram and Facebook you need to stand out before anyone buys. We come up with the angles, create or source the creatives, set up the campaigns and test what works.",
      points: ["Creative angles and ad concepts", "A campaign structure that scales", "Testing message, visuals and audience", "Clear reporting on what it delivers"],
      fit: "For brands with a product that looks good on camera.",
    },
  },
  {
    slug: "tiktok-ads",
    cat: "ads",
    nl: {
      title: "TikTok Ads",
      short: "Video-advertenties met hooks die werken op TikTok.",
      intro: "TikTok vraagt om een eigen aanpak: snel, echt en native. Wij combineren sterke hooks en videoformats met een campagne-opzet die verkeer naar je webshop stuurt.",
      points: ["Hooks en videoformats voor TikTok", "Spark Ads met creators", "Campagne-opzet en meting", "Een webshop die aansluit na de klik"],
      fit: "Voor merken die een jongere doelgroep willen bereiken.",
    },
    en: {
      title: "TikTok Ads",
      short: "Video ads with hooks that work on TikTok.",
      intro: "TikTok needs its own approach: fast, real and native. We combine strong hooks and video formats with a campaign setup that drives traffic to your store.",
      points: ["Hooks and video formats for TikTok", "Spark Ads with creators", "Campaign setup and tracking", "A store that delivers after the click"],
      fit: "For brands that want to reach a younger audience.",
    },
  },
  {
    slug: "snapchat-ads",
    cat: "ads",
    nl: {
      title: "Snapchat Ads",
      short: "Verticale advertenties voor een jonge, mobiele doelgroep.",
      intro: "Snapchat bereikt een doelgroep die je op andere kanalen lastig vindt. Wij zetten campagnes op met verticale creatives en een mobiele landingspagina die aansluit.",
      points: ["Doelgroep en kanaalrol bepalen", "Verticale creatives", "Mobiele landingspagina", "Meting en evaluatie"],
      fit: "Voor merken met een doelgroep onder de 30.",
    },
    en: {
      title: "Snapchat Ads",
      short: "Vertical ads for a young, mobile audience.",
      intro: "Snapchat reaches an audience that's hard to find on other channels. We set up campaigns with vertical creatives and a mobile landing page that fits.",
      points: ["Defining audience and channel role", "Vertical creatives", "Mobile landing page", "Tracking and evaluation"],
      fit: "For brands with an audience under 30.",
    },
  },
  {
    slug: "pinterest-ads",
    cat: "ads",
    nl: {
      title: "Pinterest Ads",
      short: "Advertenties op het moment dat mensen inspiratie zoeken.",
      intro: "Op Pinterest zijn mensen aan het plannen en verzamelen. Dat maakt het sterk voor mode, interieur, beauty en cadeaus. Wij koppelen je productcatalogus en maken campagnes die inspireren.",
      points: ["Productcatalogus koppelen", "Creatives die passen bij Pinterest", "Campagnes rond seizoenen en momenten", "Evaluatie per product en thema"],
      fit: "Voor merken in mode, interieur, beauty en lifestyle.",
    },
    en: {
      title: "Pinterest Ads",
      short: "Ads at the moment people are looking for inspiration.",
      intro: "On Pinterest, people are planning and collecting. That makes it strong for fashion, interior, beauty and gifts. We connect your product catalogue and create campaigns that inspire.",
      points: ["Connecting your product catalogue", "Creatives that fit Pinterest", "Campaigns around seasons and moments", "Evaluation per product and theme"],
      fit: "For brands in fashion, interior, beauty and lifestyle.",
    },
  },
  {
    slug: "cro-optimalisatie",
    cat: "shop",
    nl: {
      title: "CRO & conversieoptimalisatie",
      short: "Meer bestellingen uit de bezoekers die je al hebt.",
      intro: "Meer verkeer kopen is duur. Vaak zit er meer winst in de shop zelf: productpagina's die twijfel wegnemen, een kortere route naar de checkout en minder afhakers. Wij zoeken de frictie op en testen verbeteringen.",
      points: ["Analyse van gedrag en afhakers", "Productpagina's die overtuigen", "Een snellere route naar de checkout", "Hypotheses testen met data"],
      fit: "Voor webshops met verkeer, maar een conversie die beter kan.",
    },
    en: {
      title: "CRO & conversion optimisation",
      short: "More orders from the visitors you already have.",
      intro: "Buying more traffic is expensive. Often there's more to gain in the store itself: product pages that remove doubt, a shorter route to checkout and fewer drop-offs. We find the friction and test improvements.",
      points: ["Analysis of behaviour and drop-offs", "Product pages that convince", "A faster route to checkout", "Testing hypotheses with data"],
      fit: "For stores with traffic, but a conversion rate that could be better.",
    },
  },
  {
    slug: "webshop-bouwen",
    cat: "shop",
    nl: {
      title: "Webshop bouwen",
      short: "Een Shopify-webshop die net zo goed verkoopt als hij eruitziet.",
      intro: "Een webshop is je etalage en je kassa tegelijk. Wij bouwen shops op Shopify die je merk laten zien, snel laden en de klant zonder gedoe naar de checkout brengen.",
      points: ["Ontwerp in jouw huisstijl", "Bouw en inrichting in Shopify", "Koppelingen met e-mail, ads en betalen", "Uitleg zodat je zelf kunt beheren"],
      fit: "Voor merken die starten of toe zijn aan een nieuwe shop.",
    },
    en: {
      title: "Shopify store build",
      short: "A Shopify store that sells as well as it looks.",
      intro: "Your store is your shop window and your till at the same time. We build Shopify stores that show off your brand, load fast and get customers to checkout without hassle.",
      points: ["Design in your brand style", "Build and setup in Shopify", "Integrations with email, ads and payments", "Training so you can manage it yourself"],
      fit: "For brands starting out or ready for a new store.",
    },
  },
  {
    slug: "email-marketing",
    cat: "shop",
    nl: {
      title: "E-mailmarketing & automation",
      short: "Welkomstmails, verlaten winkelwagens en herhaalaankopen die automatisch verkopen.",
      intro: "De eerste aankoop is pas het begin. Wij bouwen en beheren de e-mails in Klaviyo die elke dag verkopen: een welkomstreeks, herinneringen bij een verlaten winkelwagen, mails na de aankoop en campagnes met een echte reden om te openen.",
      points: ["Welkomstreeks voor nieuwe inschrijvers", "Verlaten winkelwagen en bekeken producten", "Herhaalaankopen en win-back", "Campagnes en nieuwsbrieven in jouw toon"],
      fit: "Voor webshops die al verkopen en meer uit hun bestaande klanten willen halen.",
    },
    en: {
      title: "Email marketing & automation",
      short: "Welcome emails, abandoned carts and repeat purchases that sell on autopilot.",
      intro: "The first purchase is just the beginning. We build and manage the emails in Klaviyo that sell every day: a welcome series, abandoned cart reminders, post-purchase emails and campaigns with a real reason to open.",
      points: ["Welcome series for new subscribers", "Abandoned cart and browse abandonment", "Repeat purchases and win-back", "Campaigns and newsletters in your tone of voice"],
      fit: "For stores that already sell and want to get more out of their existing customers.",
    },
  },
  {
    slug: "social-media-beheer",
    cat: "content",
    nl: {
      title: "Social media beheer",
      short: "Een vaste planning en content die bij je merk past.",
      intro: "Social media werkt als je het volhoudt. Wij maken een planning, maken of regelen de content en houden je kanalen actief, zodat je merk zichtbaar blijft zonder dat jij er elke dag mee bezig bent.",
      points: ["Contentplanning per maand", "Posts, reels en stories", "Toon en stijl die bij je merk passen", "Maandelijks overzicht van wat werkt"],
      fit: "Voor merken die zichtbaar willen blijven maar er zelf geen tijd voor hebben.",
    },
    en: {
      title: "Social media management",
      short: "A steady content plan and posts that fit your brand.",
      intro: "Social media works when you keep it up. We make a plan, create or source the content and keep your channels active, so your brand stays visible without you spending every day on it.",
      points: ["Monthly content plan", "Posts, reels and stories", "Tone and style that fit your brand", "A monthly overview of what works"],
      fit: "For brands that want to stay visible but don't have the time.",
    },
  },
  {
    slug: "ugc-creators",
    cat: "content",
    nl: {
      title: "UGC creators & content",
      short: "Echte creators die content maken voor je advertenties en socials.",
      intro: "Content van echte mensen voelt eerlijker en werkt vaak beter in advertenties. Wij zoeken creators die bij je merk passen, briefen ze en zorgen dat de content bruikbaar is voor ads en social.",
      points: ["Creators kiezen die bij je merk passen", "Briefing met hooks en invalshoeken", "Content geschikt voor ads en organisch", "Rechten en afspraken goed geregeld"],
      fit: "Voor merken die meer en betere content nodig hebben voor hun ads.",
    },
    en: {
      title: "UGC creators & content",
      short: "Real creators making content for your ads and socials.",
      intro: "Content from real people feels more honest and often performs better in ads. We find creators who fit your brand, brief them and make sure the content is usable for ads and social.",
      points: ["Choosing creators who fit your brand", "Briefs with hooks and angles", "Content suited for ads and organic", "Rights and agreements properly arranged"],
      fit: "For brands that need more and better content for their ads.",
    },
  },
];

export const byCat = (k: CategoryKey) => allServices.filter((s) => s.cat === k);
export const getService = (slug: string) => allServices.find((s) => s.slug === slug);
export const catText = (k: CategoryKey, lang: Lang) => categories.find((c) => c.key === k)![lang];
