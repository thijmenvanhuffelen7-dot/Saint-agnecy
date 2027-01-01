// Eerdere 15 mails, niet op de site. Terugzetten: afbeelding van /bewaard/werk naar /public/werk en de regel naar lib/portfolio.ts.
import type { Piece } from "@/lib/portfolio";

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
    file: "reviews-streetwear", w: 720, h: 3880,
    nl: { type: "Reviewmail", shop: "Streetwear", why: "Voor lezers die het merk nog niet kennen. Eerst de beoordeling en foto's van dragers, daarna pas de producten." },
    en: { type: "Review email", shop: "Streetwear", why: "For readers who don't know the brand yet. First the rating and photos of people wearing it, only then the products." },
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
    file: "kerstsale", w: 800, h: 4429,
    nl: { type: "Kerstsale", shop: "Herenkleding", why: "De korting staat bovenaan. Daaronder vier cadeaus, elk met prijs en een eigen knop." },
    en: { type: "Christmas sale", shop: "Menswear", why: "The discount is at the top. Below it are four gifts, each with a price and its own button." },
  },
  {
    file: "nachtkleding", w: 800, h: 6830,
    nl: { type: "Lookbook", shop: "Nachtkleding", why: "Vier sets, elk met een eigen naam en foto's. Je klikt meteen door naar de set die je mooi vindt." },
    en: { type: "Lookbook", shop: "Sleepwear", why: "Four sets, each with its own name and photos. You click straight through to the set you like." },
  },
  {
    file: "sportset", w: 800, h: 4619,
    nl: { type: "Nieuwe collectie", shop: "Sportkleding", why: "De mail gaat over één nieuwe set. Onderaan staan twee sets die erbij passen." },
    en: { type: "New collection", shop: "Activewear", why: "The email is about one new set. Two matching sets are at the bottom." },
  },
  {
    file: "kasjmier", w: 800, h: 7637,
    nl: { type: "Productlancering", shop: "Truien", why: "Eerst drie nieuwe truien met hun kleuren, daarna de rest van de collectie." },
    en: { type: "Product launch", shop: "Knitwear", why: "First three new jumpers with their colours, then the rest of the collection." },
  },
];
