// Portfolio op de homepage.
// Mail toevoegen: zet de afbeelding in /public/werk (merknamen eerst afschermen) en zet hier een regel bij.
// Met `story` wordt het een case, zonder `story` komt de mail in het raster.
export type Copy = { type: string; shop: string; why: string; story?: { title: [string, string]; goal: string; choices: string[] } };
export type Piece = { file: string; w: number; h: number; nl: Copy; en: Copy };

export const pieces: Piece[] = [
  {
    file: "avondjurken", w: 513, h: 1920,
    nl: { type: "Campagne", shop: "Jurkenwinkel", why: "Begint bij het moment, een avond uit, en pas daarna bij de jurk. De levertijd staat er meteen bij, want een datum schuift niet op." },
    en: { type: "Campaign", shop: "Dress store", why: "Starts with the moment, a night out, and only then the dress. Delivery time is right there, because a date won't move." },
  },
  {
    file: "zomergeuren", w: 560, h: 1920,
    nl: { type: "Zomercampagne", shop: "Parfumwinkel", why: "Een geur kun je niet ruiken in een mail. Daarom krijgt elk flesje een moment waarop je het draagt." },
    en: { type: "Summer campaign", shop: "Perfume store", why: "You can't smell a scent in an email. So each bottle gets a moment to wear it." },
  },
  {
    file: "staffelkorting", w: 546, h: 1795,
    nl: { type: "Kortingsactie", shop: "Streetwear", why: "De korting groeit mee met het aantal stuks. In één blok zie je wat je krijgt, zonder code." },
    en: { type: "Offer", shop: "Streetwear", why: "The discount grows with the number of pieces. One block shows what you get, no code needed." },
  },
  {
    file: "laatste-dag", w: 610, h: 1920,
    nl: { type: "Laatste dag", shop: "Herenkleding", why: "Drie stukken die samen één outfit maken. Zo wordt een laatste kans ook een reden om er iets bij te nemen." },
    en: { type: "Last day", shop: "Menswear", why: "Three pieces that make one outfit. A last chance becomes a reason to add something too." },
  },
  {
    file: "welkom-jurken", w: 473, h: 1920,
    nl: { type: "Welkomstmail", shop: "Jurkenwinkel", why: "De beloofde korting staat bovenaan, met de code erbij. Daaronder de bestsellers, voor wie nog niet weet wat hij zoekt." },
    en: { type: "Welcome email", shop: "Dress store", why: "The promised discount sits at the top, code included. Bestsellers follow, for anyone who doesn't know what they want yet." },
  },
  {
    file: "nieuwe-longsleeves", w: 642, h: 1920,
    nl: { type: "Nieuwe collectie", shop: "Streetwear", why: "Eén shirt in drie kleuren. Elke kleur heeft een eigen knop, zodat je meteen op de goede pagina komt." },
    en: { type: "New collection", shop: "Streetwear", why: "One shirt in three colours. Each colour has its own button, so you land on the right page." },
  },
  {
    file: "herfstgeuren", w: 533, h: 1920,
    nl: { type: "Herfstcampagne", shop: "Parfumwinkel", why: "Drie favorieten in plaats van het hele assortiment. Bij elke geur staat in gewone woorden hoe hij ruikt." },
    en: { type: "Autumn campaign", shop: "Perfume store", why: "Three favourites instead of the whole range. Each scent is described in plain words." },
  },
  {
    file: "cadeaugids", w: 720, h: 5924,
    nl: { type: "Cadeaugids", shop: "Streetwear", why: "Ingedeeld op voor wie je iets zoekt. De laatste besteldag staat bovenaan en komt onderaan terug." },
    en: { type: "Gift guide", shop: "Streetwear", why: "Sorted by who you're buying for. The last order date is at the top and returns at the end." },
  },
  {
    file: "een-schoen", w: 419, h: 1650,
    nl: {
      type: "Productmail", shop: "Herenschoenen", why: "Eén product, drie manieren om het te dragen.",
      story: {
        title: ["Eén schoen,", "drie outfits."],
        goal: "Laten zien waarom een loafer in de kast van bijna elke man past.",
        choices: ["De hele mail gaat over één product", "Drie foto's laten zien waar je hem bij draagt", "Elke outfit heeft een eigen knop"],
      },
    },
    en: {
      type: "Product email", shop: "Men's shoes", why: "One product, three ways to wear it.",
      story: {
        title: ["One shoe,", "three outfits."],
        goal: "Show why a loafer fits in almost every man's wardrobe.",
        choices: ["The whole email is about one product", "Three photos show what to wear it with", "Each outfit has its own button"],
      },
    },
  },
  {
    file: "kerstcadeaus", w: 720, h: 3605,
    nl: {
      type: "Kerstcampagne", shop: "Kruiden en thee", why: "Kiezen op budget in plaats van op product.",
      story: {
        title: ["Een cadeau", "voor elk budget."],
        goal: "Van gewone keukenproducten een kerstcadeau maken.",
        choices: ["Kiezen op budget, van onder €25 tot boven €50", "De korting komt pas na de cadeau-ideeën", "De voorwaarden staan gewoon in de mail"],
      },
    },
    en: {
      type: "Christmas campaign", shop: "Herbs and tea", why: "Choose by budget instead of by product.",
      story: {
        title: ["A gift for", "every budget."],
        goal: "Turn everyday kitchen products into a Christmas gift.",
        choices: ["Choose by budget, from under €25 to over €50", "The discount only comes after the gift ideas", "The terms are simply in the email"],
      },
    },
  },
  {
    file: "reviews-streetwear", w: 720, h: 3880,
    nl: {
      type: "Reviewmail", shop: "Streetwear", why: "Kopers doen het woord, het merk niet.",
      story: {
        title: ["Laat kopers", "het vertellen."],
        goal: "Nieuwe lezers over de streep trekken die het merk nog niet kennen.",
        choices: ["De beoordeling staat boven de kop", "Foto's van dragers in plaats van studiobeelden", "Daarna pas de producten, met prijs en knop"],
      },
    },
    en: {
      type: "Review email", shop: "Streetwear", why: "Buyers do the talking, not the brand.",
      story: {
        title: ["Let buyers", "tell it."],
        goal: "Win over new readers who don't know the brand yet.",
        choices: ["The rating sits above the headline", "Photos of people wearing it instead of studio shots", "Only then the products, with price and button"],
      },
    },
  },
];
