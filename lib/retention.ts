// Teksten van de homepage (e-mail retention), per taal. Houd nl en en gelijk van opbouw.
import type { Lang } from "./i18n";

export type ShopKey = "koffie" | "huid" | "kleding";
export const shopKeys: ShopKey[] = ["koffie", "huid", "kleding"];

const nl = {
  hero: {
    h1: ["Klanten die", "terugkomen."],
    lead: "Saint Agency bouwt en beheert de e‑mailmarketing van je Shopify-webshop in Klaviyo. Zo blijft het niet bij één bestelling.",
    cta: "Gratis analyse aanvragen",
    folders: [
      { tab: "Welkom", when: "Dag 0", subject: "Leuk dat je er bent." },
      { tab: "Winkelwagen", when: "Dag 2", subject: "Je mandje staat er nog." },
      { tab: "Na aankoop", when: "Dag 5", subject: "Je pakket is binnen. En nu?" },
    ],
    front: {
      tab: "Opnieuw kopen",
      title: "Je koffie is bijna op.",
      body: "Dag 30. Eén mail, precies op het moment dat iemand weer nodig heeft wat jij verkoopt. Hij gaat vanzelf de deur uit, ook als jij slaapt.",
      link: "Bekijk alle mails",
    },
  },
  mails: {
    h2: "Vijf mails die blijven werken",
    lead: "Je zet ze één keer goed neer. Daarna krijgt elke klant ze op het juiste moment. Kies een soort webshop en bekijk hoe dat eruitziet.",
    choose: "Soort webshop",
    shops: { koffie: "Koffie", huid: "Huidverzorging", kleding: "Kleding" },
    from: { koffie: "Jouw koffiemerk", huid: "Jouw huidmerk", kleding: "Jouw kledingmerk" },
    note: "Dit zijn voorbeelden die we voor deze pagina hebben gemaakt. Jouw mails krijgen jouw stijl.",
    scroll: "Mails, scroll opzij",
    flows: [
      { name: "Welkom", when: "Direct na de inschrijving" },
      { name: "Winkelwagen", when: "Een paar uur na het afhaken" },
      { name: "Na de aankoop", when: "Als het pakket binnen is" },
      { name: "Opnieuw kopen", when: "Als het product bijna op is" },
      { name: "Win-back", when: "Als iemand lang niets kocht" },
    ],
    copy: {
      koffie: [
        { title: "Welkom aan de bar", body: "Niet elke koffie past bij je ochtend. Vertel ons hoe je zet, dan wijzen we je de juiste zak.", btn: "Vind je smaak" },
        { title: "Nog even wakker?", body: "Je bonen liggen nog in je mandje. We branden ze pas als jij bestelt.", btn: "Naar je mandje" },
        { title: "Zo zet je hem goed", body: "Je bonen zijn binnen. Met deze maling en deze temperatuur smaken ze zoals wij ze bedoelen.", btn: "Lees de zetgids" },
        { title: "Bijna de laatste kop", body: "Je zak raakt leeg. Bestel nu, dan sta je morgen niet voor een lege bus.", btn: "Bestel dezelfde" },
        { title: "Drink je nog koffie?", body: "Het is even stil. Sinds je laatste bestelling hebben we een nieuwe branding.", btn: "Proef de nieuwe" },
      ],
      huid: [
        { title: "Begin bij je huid", body: "Droog, vet of allebei tegelijk? Drie vragen en je weet waar je mee begint.", btn: "Doe de huidtest" },
        { title: "Je serum wacht nog", body: "Twijfel je of het bij je past? Lees voor welke huid het is gemaakt.", btn: "Naar je mandje" },
        { title: "Eerst reinigen, dan dit", body: "Je serum is binnen. Twee druppels, ’s avonds, op een schone huid. Meer is niet beter.", btn: "Bekijk de routine" },
        { title: "Nog een paar druppels", body: "Je flesje is bijna leeg. Ga je door, dan houd je je routine vast.", btn: "Vul je flesje aan" },
        { title: "Hoe gaat het met je huid?", body: "Een nieuw seizoen vraagt vaak iets anders. We denken graag met je mee.", btn: "Kies opnieuw" },
      ],
      kleding: [
        { title: "Kleding die blijft", body: "We maken weinig, en we maken het goed. Begin bij de stukken die altijd passen.", btn: "Bekijk de basis" },
        { title: "Jouw maat is er nog", body: "Je trui ligt nog in je mandje. Twijfel je over de maat? We helpen je kiezen.", btn: "Naar je mandje" },
        { title: "Zo blijft hij mooi", body: "Je trui is binnen. Was hem koud, laat hem liggend drogen en hij gaat jaren mee.", btn: "Lees de wastips" },
        { title: "Hier past dit bij", body: "Je hebt de trui al. Deze broek is er in dezelfde kleurfamilie bij gemaakt.", btn: "Maak het compleet" },
        { title: "Er hangt iets nieuws", body: "Sinds je laatste bezoek is de collectie veranderd. We hebben jouw maat klaargezet.", btn: "Bekijk wat nieuw is" },
      ],
    } as Record<ShopKey, { title: string; body: string; btn: string }[]>,
  },
  calc: {
    h2: "Reken het zelf uit",
    lead: "Je hebt al betaald om iemand binnen te halen. Zie wat het scheelt als een deel van je nieuwe klanten nog één keer bestelt.",
    customers: "Nieuwe klanten per maand",
    order: "Gemiddeld bestelbedrag",
    extra: "Klanten die extra terugkomen",
    of100: "van de 100",
    result: "extra omzet per jaar",
    line: (n: string, m: string) => `Dat zijn ${n} extra bestellingen per maand, samen ${m}.`,
    note: "Een rekensom met jouw getallen, geen belofte. In de gratis analyse kijken we wat voor jouw shop realistisch is.",
  },
  get: {
    h2: "Alles rond e-mail",
    items: [
      { title: "Automatische mails", list: ["Welkomstreeks", "Verlaten winkelwagen en bekeken producten", "Na de aankoop", "Opnieuw kopen en win-back"] },
      { title: "Campagnes", list: ["Een mailkalender per maand", "Lanceringen, acties en feestdagen", "Elke mail met een reden om te openen"] },
      { title: "Tekst en ontwerp", list: ["Geschreven in de toon van jouw merk", "Ontworpen voor de telefoon", "Jij keurt goed voordat er iets uitgaat"] },
      { title: "Een lijst die groeit", list: ["Pop-ups en formulieren op je shop", "Groepen op basis van koopgedrag", "Opschonen, zodat je niet in de spam belandt"] },
      { title: "Cijfers in gewone taal", list: ["Omzet per mail en per flow", "Wat we testten en wat won", "Wat we volgende maand doen"] },
    ],
  },
  why: {
    h2: "Geen gewoon bureau",
    lead: "Bij veel bureaus ben je één van de velen. Wij werken alsof we bij je in het team zitten.",
    them: "Zo gaat het vaak",
    us: "Zo doen wij het",
    rows: [
      ["Dezelfde sjabloon voor elke klant", "Mails gemaakt voor jouw merk"],
      ["Een accountmanager ertussen", "Direct contact met de maker"],
      ["Rapporten vol opens en kliks", "Omzet per mail, in gewone taal"],
      ["Een maand lang alleen maar acties", "Mails met een reden om te openen"],
      ["Jij levert de briefing aan", "Wij komen met het plan"],
    ],
  },
  how: {
    h2: "Van analyse tot vaste klant",
    lead: "Wij doen het werk. Jij geeft toegang, vertelt over je merk en keurt goed wat we maken.",
    steps: [
      { name: "Analyse", body: "We bekijken je shop, je Klaviyo en de mails die je nu verstuurt. Je hoort waar klanten afhaken en wat je laat liggen. Gratis, ook als je daarna niets doet." },
      { name: "Plan", body: "Je krijgt een voorstel met wat we als eerste bouwen, waarom, en een vast maandbedrag. Pas als jij ja zegt, gaan we aan de slag." },
      { name: "Bouwen", body: "We schrijven, ontwerpen en bouwen de mails in jouw Klaviyo-account. Alles blijft van jou. Je ziet elke mail voordat hij live gaat." },
      { name: "Verbeteren", body: "Elke maand sturen we campagnes, testen we onderwerpen en timing, en laten we zien wat het opleverde." },
    ],
  },
  about: {
    h2: "Direct met Thijmen",
    text: [
      "Saint Agency is het bureau van ", "*Thijmen", ". Je praat met degene die je mails maakt, niet met een accountmanager. We werken voor ",
      "*Shopify-webshops die al verkopen", " en meer uit hun bestaande klanten willen halen. We doen dat in ", "*Klaviyo",
      ", in jouw eigen account. We sturen niet meer mail dan nodig is. We sturen mail ", "*waar iemand iets aan heeft", ".",
    ],
    cta: "Laten we kennismaken",
  },
  faq: {
    h2: "Goed om te weten",
    items: [
      { q: "Wat kost het?", a: "Dat hangt af van je shop en van wat er al staat. Na de gratis analyse krijg je een voorstel met een vast maandbedrag. Je zit nergens aan vast voordat je ja zegt." },
      { q: "Ik heb nog geen Klaviyo. Kan dat?", a: "Ja. We zetten het account op jouw naam op, koppelen het aan Shopify en nemen je bestaande lijst mee. Gebruik je nu een ander mailprogramma, dan regelen we de overstap." },
      { q: "Hoe snel merk ik er iets van?", a: "Automatische mails kunnen verkopen zodra ze live staan. Hoeveel dat is, hangt af van je bezoekers en je product. Daarom kijken we elke maand naar de cijfers en sturen we bij." },
      { q: "Vinden klanten al die mails niet irritant?", a: "Wel als ze te vaak komen en nergens over gaan. Daarom kijken we naar wat iemand kocht en wanneer, en stoppen we met mailen naar mensen die niet meer openen." },
      { q: "Wat moet ik zelf doen?", a: "Toegang geven, vertellen hoe je merk klinkt en goedkeuren wat we maken. De rest doen wij." },
    ],
  },
  start: {
    h2: "Laat ze terugkomen.",
    lead: "Vraag de gratis analyse aan. We bekijken je shop en je mails, en je hoort binnen twee werkdagen van ons.",
    toolLabel: "Met welk mailprogramma werk je nu?",
    tools: ["Klaviyo", "Shopify Email", "Mailchimp", "Een ander programma", "Nog geen"],
  },
};

export type Retention = typeof nl;

const en: Retention = {
  hero: {
    h1: ["Customers who", "come back."],
    lead: "Saint Agency builds and runs the email marketing for your Shopify store in Klaviyo. So one order doesn't stay just one.",
    cta: "Request a free audit",
    folders: [
      { tab: "Welcome", when: "Day 0", subject: "Good to have you." },
      { tab: "Cart", when: "Day 2", subject: "Your cart is still waiting." },
      { tab: "Post-purchase", when: "Day 5", subject: "Your parcel is here. Now what?" },
    ],
    front: {
      tab: "Reorder",
      title: "Your coffee is running low.",
      body: "Day 30. One email, right when someone needs what you sell again. It goes out by itself, even while you sleep.",
      link: "See all emails",
    },
  },
  mails: {
    h2: "Five emails that keep working",
    lead: "You set them up properly once. After that, every customer gets them at the right moment. Pick a type of store to see what that looks like.",
    choose: "Type of store",
    shops: { koffie: "Coffee", huid: "Skincare", kleding: "Clothing" },
    from: { koffie: "Your coffee brand", huid: "Your skincare brand", kleding: "Your clothing brand" },
    note: "These are examples we made for this page. Your emails will be in your own style.",
    scroll: "Emails, scroll sideways",
    flows: [
      { name: "Welcome", when: "Right after sign-up" },
      { name: "Cart", when: "A few hours after leaving" },
      { name: "Post-purchase", when: "Once the parcel has arrived" },
      { name: "Reorder", when: "When the product is running out" },
      { name: "Win-back", when: "When someone has gone quiet" },
    ],
    copy: {
      koffie: [
        { title: "Welcome to the bar", body: "Not every coffee suits your morning. Tell us how you brew and we'll point you to the right bag.", btn: "Find your taste" },
        { title: "Still awake?", body: "Your beans are still in your cart. We only roast them once you order.", btn: "Back to your cart" },
        { title: "How to brew it right", body: "Your beans are here. With this grind and this temperature they taste the way we intended.", btn: "Read the guide" },
        { title: "Nearly the last cup", body: "Your bag is running out. Order now and you won't face an empty tin tomorrow.", btn: "Order the same" },
        { title: "Still drinking coffee?", body: "It's been quiet. Since your last order we've added a new roast.", btn: "Try the new one" },
      ],
      huid: [
        { title: "Start with your skin", body: "Dry, oily or both at once? Three questions and you know where to begin.", btn: "Take the skin test" },
        { title: "Your serum is waiting", body: "Not sure it's right for you? Read which skin it was made for.", btn: "Back to your cart" },
        { title: "Cleanse first, then this", body: "Your serum is here. Two drops, at night, on clean skin. More isn't better.", btn: "See the routine" },
        { title: "A few drops left", body: "Your bottle is nearly empty. Top it up and keep your routine going.", btn: "Top up your bottle" },
        { title: "How is your skin doing?", body: "A new season often calls for something else. We're happy to help you choose.", btn: "Choose again" },
      ],
      kleding: [
        { title: "Clothes that last", body: "We make a little, and we make it well. Start with the pieces that always fit.", btn: "See the basics" },
        { title: "Your size is still here", body: "Your sweater is still in your cart. Unsure about the size? We'll help you choose.", btn: "Back to your cart" },
        { title: "Keep it looking good", body: "Your sweater is here. Wash it cold, dry it flat and it will last for years.", btn: "Read the care tips" },
        { title: "This goes with it", body: "You already have the sweater. These trousers were made in the same colour family.", btn: "Complete the look" },
        { title: "Something new is in", body: "The collection has changed since your last visit. We've set your size aside.", btn: "See what's new" },
      ],
    },
  },
  calc: {
    h2: "Do the maths yourself",
    lead: "You've already paid to win someone over. See what changes when some of your new customers order just once more.",
    customers: "New customers per month",
    order: "Average order value",
    extra: "Extra customers who return",
    of100: "out of 100",
    result: "extra revenue per year",
    line: (n: string, m: string) => `That's ${n} extra orders per month, ${m} in total.`,
    note: "A sum with your own numbers, not a promise. In the free audit we look at what's realistic for your store.",
  },
  get: {
    h2: "Everything around email",
    items: [
      { title: "Automated emails", list: ["Welcome series", "Abandoned cart and viewed products", "Post-purchase", "Reorder and win-back"] },
      { title: "Campaigns", list: ["A monthly email calendar", "Launches, offers and holidays", "Every email with a reason to open"] },
      { title: "Copy and design", list: ["Written in your brand's voice", "Designed for the phone", "You approve before anything goes out"] },
      { title: "A list that grows", list: ["Pop-ups and forms on your store", "Groups based on buying behaviour", "Regular clean-ups to stay out of spam"] },
      { title: "Numbers in plain language", list: ["Revenue per email and per flow", "What we tested and what won", "What we'll do next month"] },
    ],
  },
  why: {
    h2: "Not your usual agency",
    lead: "At many agencies you're one of many. We work as if we're part of your team.",
    them: "How it often goes",
    us: "How we do it",
    rows: [
      ["The same template for every client", "Emails made for your brand"],
      ["An account manager in between", "Direct contact with the maker"],
      ["Reports full of opens and clicks", "Revenue per email, in plain language"],
      ["A whole month of nothing but discounts", "Emails with a reason to open"],
      ["You write the brief", "We bring the plan"],
    ],
  },
  how: {
    h2: "From audit to loyal customer",
    lead: "We do the work. You give us access, tell us about your brand and approve what we make.",
    steps: [
      { name: "Audit", body: "We look at your store, your Klaviyo and the emails you send now. You'll hear where customers drop off and what you're missing. Free, even if you do nothing after." },
      { name: "Plan", body: "You get a proposal with what we'd build first, why, and a fixed monthly fee. We only start once you say yes." },
      { name: "Build", body: "We write, design and build the emails in your own Klaviyo account. Everything stays yours. You see every email before it goes live." },
      { name: "Improve", body: "Every month we send campaigns, test subject lines and timing, and show you what it brought in." },
    ],
  },
  about: {
    h2: "Straight to Thijmen",
    text: [
      "Saint Agency is ", "*Thijmen", "'s agency. You talk to the person who makes your emails, not to an account manager. We work for ",
      "*Shopify stores that already sell", " and want to get more out of their existing customers. We do that in ", "*Klaviyo",
      ", in your own account. We don't send more email than needed. We send email ", "*people find useful", ".",
    ],
    cta: "Let's talk",
  },
  faq: {
    h2: "Good to know",
    items: [
      { q: "What does it cost?", a: "That depends on your store and what's already in place. After the free audit you get a proposal with a fixed monthly fee. You're not committed to anything until you say yes." },
      { q: "I don't have Klaviyo yet. Is that OK?", a: "Yes. We set up the account in your name, connect it to Shopify and bring over your existing list. If you use another email tool now, we handle the switch." },
      { q: "How soon will I notice something?", a: "Automated emails can sell as soon as they're live. How much depends on your visitors and your product. That's why we look at the numbers and adjust every month." },
      { q: "Won't customers find all those emails annoying?", a: "They will if emails come too often and say nothing. So we look at what someone bought and when, and stop emailing people who no longer open." },
      { q: "What do I need to do myself?", a: "Give us access, tell us how your brand sounds and approve what we make. We do the rest." },
    ],
  },
  start: {
    h2: "Bring them back.",
    lead: "Request the free audit. We look at your store and your emails, and you'll hear from us within two business days.",
    toolLabel: "Which email tool do you use now?",
    tools: ["Klaviyo", "Shopify Email", "Mailchimp", "Another tool", "None yet"],
  },
};

export const retention: Record<Lang, Retention> = { nl, en };
