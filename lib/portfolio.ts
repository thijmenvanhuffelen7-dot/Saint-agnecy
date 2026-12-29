// Portfolio op de homepage. Nu zes eigen voorbeeldcampagnes voor bedachte merken.
// Echt klantwerk toevoegen: zet een afbeelding in /public/werk en gebruik { image: "/werk/naam.webp", ... }
// met de naam van de klant in `client`. Dan verdwijnt het label "Voorbeeld" vanzelf.
import type { Lang } from "./i18n";

export type Brand = "koffie" | "huid" | "trui";
export type Art = "zak" | "kop" | "bonen" | "serum" | "set" | "trui" | "broek" | "stapel";
type Block =
  | { kind: "steps"; items: string[] }
  | { kind: "products"; items: [Art, string][] }
  | { kind: "line"; art: Art; name: string; detail: string };

type Text = {
  type: string;
  client: string;
  why: string;
  subject: string;
  mark: string;
  title: string;
  body: string;
  btn: string;
  block: Block;
  close: string;
};
export type Piece = { id: string; brand: Brand; tone: string; art: Art; image?: string; nl: Text; en: Text };

export const pieces: Piece[] = [
  {
    id: "koffie-welkom", brand: "koffie", tone: "a", art: "zak",
    nl: {
      type: "Welkomstmail", client: "Koffiemerk", why: "Vraagt eerst hoe iemand koffie zet. Dat antwoord bepaalt welke mails daarna komen.",
      subject: "Hoe zet jij koffie?", mark: "koffie.", title: "Eerst even kennismaken.", body: "Niet elke boon past bij je ochtend. Vertel hoe je zet, dan wijzen we je de juiste zak.", btn: "Kies je smaak",
      block: { kind: "products", items: [["kop", "Filter"], ["bonen", "Espresso"]] }, close: "Tot in de keuken.",
    },
    en: {
      type: "Welcome email", client: "Coffee brand", why: "Asks how someone brews first. The answer decides which emails follow.",
      subject: "How do you brew?", mark: "coffee.", title: "Let's get acquainted.", body: "Not every bean suits your morning. Tell us how you brew and we'll point you to the right bag.", btn: "Pick your taste",
      block: { kind: "products", items: [["kop", "Filter"], ["bonen", "Espresso"]] }, close: "See you in the kitchen.",
    },
  },
  {
    id: "huid-routine", brand: "huid", tone: "a", art: "serum",
    nl: {
      type: "Na de aankoop", client: "Huidverzorging", why: "Legt uit hoe je het gebruikt, nog voor iemand twijfelt. Wie het goed gebruikt, koopt het eerder opnieuw.",
      subject: "Je serum is er. Zo gebruik je het.", mark: "huid", title: "Twee druppels zijn genoeg", body: "Meer smeren helpt niet. Rustig opbouwen wel. Dit is je routine voor de eerste weken.", btn: "Bekijk de routine",
      block: { kind: "steps", items: ["Reinig met lauw water", "Twee druppels op een droge huid", "Wacht even, dan je crème"] }, close: "Vragen? Antwoord gewoon op deze mail.",
    },
    en: {
      type: "Post-purchase", client: "Skincare", why: "Explains how to use it before doubt sets in. People who use it well are more likely to buy again.",
      subject: "Your serum is here. How to use it.", mark: "skin", title: "Two drops are enough", body: "Using more won't help. Building up slowly will. This is your routine for the first weeks.", btn: "See the routine",
      block: { kind: "steps", items: ["Cleanse with lukewarm water", "Two drops on dry skin", "Wait a moment, then your cream"] }, close: "Questions? Just reply to this email.",
    },
  },
  {
    id: "trui-nieuw", brand: "trui", tone: "a", art: "trui",
    nl: {
      type: "Campagne", client: "Kledingmerk", why: "Verkoopt een nieuwe collectie zonder korting. Eén product krijgt de hoofdrol, de rest volgt.",
      subject: "Hij is terug, in blauw", mark: "TRUI", title: "Terug in blauw", body: "Dezelfde trui als vorig jaar, met een nieuwe streep. We hebben er niet veel gemaakt.", btn: "Bekijk de trui",
      block: { kind: "products", items: [["broek", "De broek"], ["stapel", "De basis"]] }, close: "Op is op. Dat menen we.",
    },
    en: {
      type: "Campaign", client: "Clothing brand", why: "Sells a new collection without a discount. One product leads, the rest follows.",
      subject: "It's back, in blue", mark: "KNIT", title: "Back in blue", body: "The same sweater as last year, with a new stripe. We didn't make many.", btn: "See the sweater",
      block: { kind: "products", items: [["broek", "The trousers"], ["stapel", "The basics"]] }, close: "Gone is gone. We mean it.",
    },
  },
  {
    id: "huid-mandje", brand: "huid", tone: "b", art: "set",
    nl: {
      type: "Verlaten winkelwagen", client: "Huidverzorging", why: "Neemt de twijfel weg in plaats van meteen korting te geven.",
      subject: "Twijfel je nog?", mark: "huid", title: "Neem gerust de tijd", body: "Je mandje blijft staan. Weet je niet zeker of het bij je huid past? Dat zoeken we samen uit.", btn: "Terug naar je mandje",
      block: { kind: "line", art: "serum", name: "Het serum", detail: "Voor de droge huid" }, close: "Niet zeker? Stel je vraag, wij lezen mee.",
    },
    en: {
      type: "Abandoned cart", client: "Skincare", why: "Takes away the doubt instead of jumping to a discount.",
      subject: "Still deciding?", mark: "skin", title: "Take your time", body: "Your cart isn't going anywhere. Not sure it suits your skin? We'll work it out together.", btn: "Back to your cart",
      block: { kind: "line", art: "serum", name: "The serum", detail: "For dry skin" }, close: "Not sure? Ask us, a person will reply.",
    },
  },
  {
    id: "trui-winback", brand: "trui", tone: "b", art: "stapel",
    nl: {
      type: "Win-back", client: "Kledingmerk", why: "Begint bij wat iemand al heeft. Daarna pas bij wat er nieuw is.",
      subject: "Hoe is het met je trui?", mark: "TRUI", title: "Hoe is het met je trui?", body: "Je kocht hem een tijdje terug. Begint hij te pluizen? Zo krijg je hem weer als nieuw.", btn: "Lees de tips",
      block: { kind: "steps", items: ["Koud wassen, binnenstebuiten", "Liggend laten drogen", "Pluisjes eraf met een kam"] }, close: "En als hij echt op is, weet je ons te vinden.",
    },
    en: {
      type: "Win-back", client: "Clothing brand", why: "Starts with what someone already owns. Only then with what's new.",
      subject: "How's your sweater?", mark: "KNIT", title: "How's your sweater?", body: "You bought it a while ago. Starting to pill? Here's how to make it look new again.", btn: "Read the tips",
      block: { kind: "steps", items: ["Wash cold, inside out", "Dry it flat", "Remove pills with a comb"] }, close: "And if it's truly worn out, you know where we are.",
    },
  },
  {
    id: "koffie-opnieuw", brand: "koffie", tone: "b", art: "kop",
    nl: {
      type: "Opnieuw kopen", client: "Koffiemerk", why: "Komt als de zak bijna leeg is. Eén knop, dezelfde bestelling.",
      subject: "Nog drie koppen te gaan", mark: "koffie.", title: "Nog drie koppen te gaan.", body: "Als we goed hebben geteld, is je zak bijna leeg. Bestel dezelfde, of probeer eens iets anders.", btn: "Bestel dezelfde",
      block: { kind: "line", art: "zak", name: "Jouw vorige zak", detail: "Hele bonen, 1 kilo" }, close: "Nog genoeg? Dan horen we je later wel.",
    },
    en: {
      type: "Reorder", client: "Coffee brand", why: "Arrives when the bag is nearly empty. One button, same order.",
      subject: "Three cups to go", mark: "coffee.", title: "Three cups to go.", body: "If we've counted right, your bag is nearly empty. Order the same, or try something else.", btn: "Order the same",
      block: { kind: "line", art: "zak", name: "Your last bag", detail: "Whole beans, 1 kilo" }, close: "Still have plenty? We'll catch you later.",
    },
  },
];

export const pieceText = (p: Piece, lang: Lang) => p[lang];
