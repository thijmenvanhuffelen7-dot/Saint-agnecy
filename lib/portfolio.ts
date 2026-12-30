// Portfolio op de homepage. De afbeeldingen staan in /public/werk.
// Mail toevoegen: maak eerst de merknamen onleesbaar (deze repo is openbaar), zet dan hier een regel bij.
// Met `story` wordt het een case, zonder `story` komt de mail in het raster. Eerdere mails: /bewaard.
export type Copy = { type: string; shop: string; why: string; story?: { title: [string, string]; goal: string; choices: string[] } };
export type Piece = { file: string; w: number; h: number; nl: Copy; en: Copy };

export const pieces: Piece[] = [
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

export const showWork = pieces.some((p) => !p.nl.story);
export const showCases = pieces.some((p) => p.nl.story);
