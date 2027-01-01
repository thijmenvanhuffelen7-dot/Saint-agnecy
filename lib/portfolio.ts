// Portfolio op de homepage. De afbeeldingen staan in /public/werk.
// Het zijn eigen ontwerpen, niet in opdracht van de merken: laat dat in de tekst erboven staan.
// Met `story` wordt het een case, zonder `story` komt de mail in het raster. Eerdere mails: /bewaard.
export type Copy = { type: string; shop: string; why: string; story?: { title: [string, string]; goal: string; choices: string[] } };
export type Piece = { file: string; w: number; h: number; nl: Copy; en: Copy };

export const pieces: Piece[] = [
  {
    file: "streetwear", w: 600, h: 2419,
    nl: { type: "Collectie", shop: "Streetwear", why: "Eén basislijn, zes stuks. De titel zegt meteen waar het over gaat." },
    en: { type: "Collection", shop: "Streetwear", why: "One core line, six pieces. The title says right away what it is about." },
  },
  {
    file: "parfum", w: 600, h: 1713,
    nl: { type: "Bundel", shop: "Parfum", why: "€288 min €48 is €240. Je ziet in één regel wat de set je scheelt." },
    en: { type: "Bundle", shop: "Fragrance", why: "€288 minus €48 is €240. One line shows what the set saves you." },
  },
  {
    file: "huidverzorging", w: 600, h: 3410,
    nl: { type: "Set", shop: "Huidverzorging", why: "Eerst het resultaat, dan de set met de prijs, daarna hoe je hem gebruikt." },
    en: { type: "Set", shop: "Skincare", why: "First the result, then the set with its price, then how to use it." },
  },
  {
    file: "pufferjas", w: 600, h: 2080,
    nl: { type: "Terug op voorraad", shop: "Jassen", why: "De hele mail gaat over één jas, van voren, van achteren en van dichtbij." },
    en: { type: "Back in stock", shop: "Jackets", why: "The whole email is about one jacket, from the front, the back and up close." },
  },
  {
    file: "nieuwe-collectie", w: 600, h: 2421,
    nl: { type: "Nieuwe collectie", shop: "Mode", why: "Begint met de nieuwe collectie. Daaronder kies je zelf een categorie." },
    en: { type: "New collection", shop: "Fashion", why: "Starts with the new collection. Below it you pick a category yourself." },
  },
  {
    file: "winterkleding", w: 600, h: 1987,
    nl: { type: "Wintercollectie", shop: "Truien", why: "Rustige opening met één knop, daarna vijf warme stuks om uit te kiezen." },
    en: { type: "Winter collection", shop: "Knitwear", why: "A calm opening with one button, then five warm pieces to choose from." },
  },
  {
    file: "gezichtsmasker", w: 600, h: 1519,
    nl: { type: "Product", shop: "Gezichtsmasker", why: "Weinig tekst en één product. Je hoeft alleen nog de maat te kiezen." },
    en: { type: "Product", shop: "Face mask", why: "Little text and one product. All you have to do is choose the size." },
  },
];

export const showWork = pieces.some((p) => !p.nl.story);
export const showCases = pieces.some((p) => p.nl.story);
