// Centrale content van de site. Pas hier teksten, merken en cases aan.

export const site = {
  name: "Saint Agency",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://saintagency.nl",
  email: "thijmen@saintagency.nl",
  instagram: "saint.agency",
  instagramUrl: "https://instagram.com/saint.agency",
  kvk: "97815845",
  btw: "NL005289760B27",
  description:
    "Saint Agency is een influencer- en PR-bureau uit Nederland. We koppelen merken aan creators en zorgen dat er over je gepraat wordt.",
};

export const nav = [
  { href: "/diensten", label: "Diensten" },
  { href: "/voor-creators", label: "Voor creators" },
  { href: "/contact", label: "Contact" },
];

// Loopt als band over de homepage. Zodra je echte klanten hebt (met hun toestemming),
// kun je hier hun namen zetten.
export const marquee = ["Mode", "Beauty", "Lifestyle", "Food", "Reizen", "Sport", "Muziek", "Tech"];

export const services = [
  {
    slug: "influencer-campagnes",
    number: "01",
    title: "Influencer campagnes",
    short: "We bedenken de campagne, zoeken de makers en houden alles strak tot de laatste post online staat.",
    body: "Jij vertelt wat je wilt bereiken, wij maken er een plan van. Daarna regelen we de briefing, de contracten en de planning, en kijken we alle content na voordat die live gaat. Na afloop krijg je een overzicht van wat het heeft opgeleverd.",
    points: ["Idee en plan", "Briefing en contracten", "Planning en controle", "Rapportage achteraf"],
  },
  {
    slug: "creator-matching",
    number: "02",
    title: "Creator matching",
    short: "Wie past bij je merk? Daar kijken we langer naar dan naar het aantal volgers.",
    body: "We bekijken wie iemands volgers zijn, hoe iemand praat en wat voor beeld die maakt. Je krijgt een korte lijst met namen en per naam waarom we denken dat het klikt.",
    points: ["Wie de volgers zijn", "Stijl en toon", "Korte lijst met uitleg", "Vaste ambassadeurs"],
  },
  {
    slug: "pr-en-media",
    number: "03",
    title: "PR en media",
    short: "We zoeken het verhaal in je merk en brengen het naar redacties die erover willen schrijven.",
    body: "Persberichten, producten opsturen naar de juiste mensen, interviews regelen of een lancering organiseren. We doen wat nodig is om je merk in de media te krijgen.",
    points: ["Verhaal en persplan", "Producten seeden", "Contact met redacties", "Events en lanceringen"],
  },
  {
    slug: "contentproductie",
    number: "04",
    title: "Creator content",
    short: "Foto's en video's voor je eigen socials en advertenties, gemaakt door creators die bij je merk passen.",
    body: "Wij zoeken de creators die het maken, schrijven de briefing en regelen de afspraken. Zo krijg je foto's en korte video's die passen bij je merk, en mag je ze ook in je eigen kanalen en advertenties gebruiken.",
    points: ["Foto en video door creators", "TikTok en Reels", "Briefing en feedback", "Gebruiksrechten geregeld"],
  },
];

// Cases. Zet hier je echte werk neer. Een afbeelding is optioneel:
// zet een foto (4:5) in public/cases/ en vul `image` in, bijvoorbeeld "/cases/naam.jpg".
export type Case = { client: string; title: string; tag: string; year: string; image?: string };

// Zolang deze lijst leeg is, wordt het blok "Werk" op de homepage niet getoond.
// Voorbeeld:
// { client: "Merknaam", title: "Lancering van de zomercollectie", tag: "Influencer campagne", year: "2026", image: "/cases/merknaam.jpg" },
export const cases: Case[] = [];

// Zet hier een echte quote van een klant (met toestemming). Laat `text` leeg om het blok te verbergen.
export const quote = {
  text: "",
  author: "",
  role: "",
};
