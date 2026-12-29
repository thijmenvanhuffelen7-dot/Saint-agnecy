// Alle diensten (vakgebieden), in het Nederlands en Engels.
// Elke dienst krijgt een eigen pagina op /diensten/<slug> en /en/services/<slug>.
import type { Lang } from "./i18n";

export type CategoryKey = "ai" | "ads" | "shop" | "content";
type Text = { title: string; short: string; intro: string; points: string[]; fit: string };
export type Service = { slug: string; cat: CategoryKey; nl: Text; en: Text };

export const categories: { key: CategoryKey; nl: { title: string; line: string }; en: { title: string; line: string } }[] = [
  {
    key: "ai",
    nl: { title: "AI & automatisering", line: "Vaste taken en rapportages automatiseren." },
    en: { title: "AI & automation", line: "Automating routine tasks and reports." },
  },
  {
    key: "ads",
    nl: { title: "Advertising", line: "Campagnes maken en beheren." },
    en: { title: "Advertising", line: "Creating and running campaigns." },
  },
  {
    key: "shop",
    nl: { title: "Webshop & retentie", line: "Je shop en de e-mails erachter." },
    en: { title: "Store & retention", line: "Your store and the emails behind it." },
  },
  {
    key: "content",
    nl: { title: "Content & social", line: "Posts en video's voor je kanalen." },
    en: { title: "Content & social", line: "Posts and videos for your channels." },
  },
];

export const allServices: Service[] = [
  {
    slug: "ai-automatisering",
    cat: "ai",
    nl: {
      title: "AI & bedrijfsautomatisering",
      short: "Terugkerend werk automatiseren met AI, workflows en koppelingen tussen je systemen.",
      intro: "Orders overzetten, klantvragen sorteren, cijfers bijwerken: dat doe je elke week opnieuw. Wij kijken welk werk zich herhaalt en laten het automatisch lopen.",
      points: ["Processen in kaart brengen en prioriteren", "Koppelingen tussen webshop, e-mail en administratie", "Workflows met AI voor tekst, sortering en samenvattingen", "Overdracht en uitleg, zodat je team ermee verder kan"],
      fit: "Voor webshops waar het team veel tijd kwijt is aan handwerk dat elke week hetzelfde is.",
    },
    en: {
      title: "AI & business automation",
      short: "Automate recurring work with AI, workflows and connections between your systems.",
      intro: "Moving orders, sorting customer questions, updating numbers: you do it again every week. We look at which work repeats and make it run automatically.",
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
      intro: "Een AI-agent voert een vaste taak voor je uit, zoals een weekrapport maken of productdata controleren. Jij bepaalt wat hij wel en niet mag.",
      points: ["Eén concrete use case als start", "Duidelijke grenzen en controlemomenten", "Koppeling met de tools die je al gebruikt", "Doorbouwen op wat werkt"],
      fit: "Voor teams met vaste taken die tijd kosten maar weinig opleveren.",
    },
    en: {
      title: "AI agents & workflow bots",
      short: "Bots that handle reports, analyses and recurring tasks for you.",
      intro: "An AI agent does a fixed task for you, like making a weekly report or checking product data. You decide what it can and can't do.",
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
      intro: "Klanten vragen vaak hetzelfde: levering, retouren, maten, voorraad. De chatbot beantwoordt dat met jouw eigen informatie en stuurt de rest door naar je team.",
      points: ["Antwoorden op basis van jouw bronnen", "Heldere grenzen: wat de bot wel en niet doet", "Overdracht naar een medewerker", "Inzicht in welke vragen het vaakst terugkomen"],
      fit: "Voor webshops met veel terugkerende klantvragen.",
    },
    en: {
      title: "AI chatbots",
      short: "A chatbot for customer questions and product info that knows when a human should take over.",
      intro: "Customers often ask the same things: delivery, returns, sizes, stock. The chatbot answers with your own information and passes the rest to your team.",
      points: ["Answers based on your own sources", "Clear limits: what the bot does and doesn't do", "Handover to a team member", "Insight into the most common questions"],
      fit: "For stores with lots of recurring customer questions.",
    },
  },
  {
    slug: "dashboards",
    cat: "ai",
    nl: {
      title: "Dashboards & AI-analyses",
      short: "Je webshop-, advertentie- en e-mailcijfers in één dashboard.",
      intro: "Je omzet staat in Shopify, je kosten in Meta en je mailcijfers in Klaviyo. Wij zetten ze bij elkaar op één scherm.",
      points: ["Eén plek voor shop, ads en e-mail", "Duidelijke definities: wat telt als resultaat", "Automatisch bijgewerkt", "Analyses in gewone taal"],
      fit: "Voor ondernemers die hun cijfers bij elkaar willen zien.",
    },
    en: {
      title: "Dashboards & AI analyses",
      short: "Your store, ad and email numbers in one dashboard.",
      intro: "Your revenue is in Shopify, your costs in Meta and your email numbers in Klaviyo. We put them together on one screen.",
      points: ["One place for store, ads and email", "Clear definitions: what counts as a result", "Updated automatically", "Analyses in plain language"],
      fit: "For founders who want to see their numbers in one place.",
    },
  },
  {
    slug: "google-ads",
    cat: "ads",
    nl: {
      title: "Google Ads",
      short: "Advertenties voor mensen die zoeken naar wat jij verkoopt.",
      intro: "Wij maken en beheren je Shopping- en zoekcampagnes. We regelen ook de productfeed en kijken naar de pagina waar mensen op landen.",
      points: ["Productfeed en Shopping-campagnes", "Zoekcampagnes op de juiste zoekwoorden", "Aansluiting tussen advertentie en landingspagina", "Maandelijks bijsturen op rendement"],
      fit: "Voor webshops met producten waar actief naar gezocht wordt.",
    },
    en: {
      title: "Google Ads",
      short: "Ads for people searching for what you sell.",
      intro: "We create and run your Shopping and search campaigns. We also take care of the product feed and check the page people land on.",
      points: ["Product feed and Shopping campaigns", "Search campaigns on the right keywords", "Ads that match the landing page", "Monthly optimisation for return"],
      fit: "For stores with products people actively search for.",
    },
  },
  {
    slug: "meta-ads",
    cat: "ads",
    nl: {
      title: "Meta Ads",
      short: "Advertenties op Instagram en Facebook.",
      intro: "Wij bedenken de advertenties, maken of regelen het beeld, zetten de campagnes klaar en testen welke het beste lopen.",
      points: ["Creatieve invalshoeken en advertentieconcepten", "Campagnestructuur die schaalbaar is", "Testen van boodschap, beeld en doelgroep", "Heldere rapportage over wat het oplevert"],
      fit: "Voor merken met een product dat goed in beeld te brengen is.",
    },
    en: {
      title: "Meta Ads",
      short: "Ads on Instagram and Facebook.",
      intro: "We come up with the ads, create or source the visuals, set up the campaigns and test which ones do best.",
      points: ["Creative angles and ad concepts", "A campaign structure that scales", "Testing message, visuals and audience", "Clear reporting on what it delivers"],
      fit: "For brands with a product that looks good on camera.",
    },
  },
  {
    slug: "tiktok-ads",
    cat: "ads",
    nl: {
      title: "TikTok Ads",
      short: "Video-advertenties op TikTok.",
      intro: "Wij maken video's die passen bij TikTok en zetten de campagnes op die verkeer naar je webshop sturen.",
      points: ["Hooks en videoformats voor TikTok", "Spark Ads met creators", "Campagne-opzet en meting", "Een webshop die aansluit na de klik"],
      fit: "Voor merken die een jongere doelgroep willen bereiken.",
    },
    en: {
      title: "TikTok Ads",
      short: "Video ads on TikTok.",
      intro: "We make videos that fit TikTok and set up the campaigns that send traffic to your store.",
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
      intro: "Wij maken staande advertenties voor Snapchat en zorgen dat de pagina erachter goed werkt op een telefoon.",
      points: ["Doelgroep en kanaalrol bepalen", "Verticale creatives", "Mobiele landingspagina", "Meting en evaluatie"],
      fit: "Voor merken met een doelgroep onder de 30.",
    },
    en: {
      title: "Snapchat Ads",
      short: "Vertical ads for a young, mobile audience.",
      intro: "We make vertical ads for Snapchat and make sure the page behind them works well on a phone.",
      points: ["Defining audience and channel role", "Vertical creatives", "Mobile landing page", "Tracking and evaluation"],
      fit: "For brands with an audience under 30.",
    },
  },
  {
    slug: "pinterest-ads",
    cat: "ads",
    nl: {
      title: "Pinterest Ads",
      short: "Advertenties op Pinterest.",
      intro: "Op Pinterest zoeken mensen ideeën voor kleding, interieur, beauty en cadeaus. Wij koppelen je productcatalogus en maken de campagnes.",
      points: ["Productcatalogus koppelen", "Creatives die passen bij Pinterest", "Campagnes rond seizoenen en momenten", "Evaluatie per product en thema"],
      fit: "Voor merken in mode, interieur, beauty en lifestyle.",
    },
    en: {
      title: "Pinterest Ads",
      short: "Ads on Pinterest.",
      intro: "On Pinterest people look for ideas for clothes, interiors, beauty and gifts. We connect your product catalogue and make the campaigns.",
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
      intro: "Wij kijken waar bezoekers in je shop afhaken, passen dat aan en testen of het beter werkt.",
      points: ["Analyse van gedrag en afhakers", "Productpagina's die overtuigen", "Een snellere route naar de checkout", "Hypotheses testen met data"],
      fit: "Voor webshops met verkeer, maar een conversie die beter kan.",
    },
    en: {
      title: "CRO & conversion optimisation",
      short: "More orders from the visitors you already have.",
      intro: "We look at where visitors leave your store, change it and test whether it works better.",
      points: ["Analysis of behaviour and drop-offs", "Product pages that convince", "A faster route to checkout", "Testing hypotheses with data"],
      fit: "For stores with traffic, but a conversion rate that could be better.",
    },
  },
  {
    slug: "webshop-bouwen",
    cat: "shop",
    nl: {
      title: "Webshop bouwen",
      short: "Een nieuwe webshop in Shopify.",
      intro: "Wij bouwen je webshop in Shopify. Hij past bij je merk, laadt snel en bestellen is makkelijk.",
      points: ["Ontwerp in jouw huisstijl", "Bouw en inrichting in Shopify", "Koppelingen met e-mail, ads en betalen", "Uitleg zodat je zelf kunt beheren"],
      fit: "Voor merken die starten of toe zijn aan een nieuwe shop.",
    },
    en: {
      title: "Shopify store build",
      short: "A new store in Shopify.",
      intro: "We build your store in Shopify. It fits your brand, loads fast and ordering is easy.",
      points: ["Design in your brand style", "Build and setup in Shopify", "Integrations with email, ads and payments", "Training so you can manage it yourself"],
      fit: "For brands starting out or ready for a new store.",
    },
  },
  {
    slug: "email-marketing",
    cat: "shop",
    nl: {
      title: "E-mailmarketing & automation",
      short: "Automatische mails en nieuwsbrieven in Klaviyo.",
      intro: "Wij maken en beheren je e-mails in Klaviyo: een welkomstreeks, herinneringen bij een verlaten winkelwagen, mails na de aankoop en nieuwsbrieven.",
      points: ["Welkomstreeks voor nieuwe inschrijvers", "Verlaten winkelwagen en bekeken producten", "Herhaalaankopen en win-back", "Campagnes en nieuwsbrieven in jouw toon"],
      fit: "Voor webshops die al verkopen en meer uit hun bestaande klanten willen halen.",
    },
    en: {
      title: "Email marketing & automation",
      short: "Automated emails and newsletters in Klaviyo.",
      intro: "We create and run your emails in Klaviyo: a welcome series, abandoned cart reminders, post-purchase emails and newsletters.",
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
      intro: "Wij maken een planning, maken of regelen de posts en plaatsen ze. Jij hoeft er niet elke dag mee bezig te zijn.",
      points: ["Contentplanning per maand", "Posts, reels en stories", "Toon en stijl die bij je merk passen", "Maandelijks overzicht van wat werkt"],
      fit: "Voor merken die zichtbaar willen blijven maar er zelf geen tijd voor hebben.",
    },
    en: {
      title: "Social media management",
      short: "A steady content plan and posts that fit your brand.",
      intro: "We make a plan, create or source the posts and publish them. You don't have to deal with it every day.",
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
      intro: "Wij zoeken creators die bij je merk passen, vertellen ze wat je nodig hebt en leveren de video's aan voor je advertenties en socials.",
      points: ["Creators kiezen die bij je merk passen", "Briefing met hooks en invalshoeken", "Content geschikt voor ads en organisch", "Rechten en afspraken goed geregeld"],
      fit: "Voor merken die meer en betere content nodig hebben voor hun ads.",
    },
    en: {
      title: "UGC creators & content",
      short: "Real creators making content for your ads and socials.",
      intro: "We find creators who fit your brand, tell them what you need and deliver the videos for your ads and socials.",
      points: ["Choosing creators who fit your brand", "Briefs with hooks and angles", "Content suited for ads and organic", "Rights and agreements properly arranged"],
      fit: "For brands that need more and better content for their ads.",
    },
  },
];

export const byCat = (k: CategoryKey) => allServices.filter((s) => s.cat === k);
export const getService = (slug: string) => allServices.find((s) => s.slug === slug);
