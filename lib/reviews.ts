// Echte reviews van klanten. Zolang deze lijst leeg is, staat het reviewblok niet op de site.
// Alleen toevoegen wat een klant echt heeft geschreven, met toestemming.
export type Review = { quote: { nl: string; en: string }; name: string; shop: string };

export const reviews: Review[] = [];
