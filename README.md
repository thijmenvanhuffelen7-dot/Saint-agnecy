# Saint Agency — website

Website van Saint Agency, e-mailmarketingbureau voor webshops. Gebouwd met Next.js. Eén pagina (DM Sans, beige met blauw en oranje); teksten staan in `lib/site.ts` en `app/page.tsx`.

## Lokaal starten

Je hebt [Node.js](https://nodejs.org) 20 of nieuwer nodig.

```bash
git clone https://github.com/thijmenvanhuffelen7-dot/Saint-agnecy.git
cd Saint-agnecy
npm install
npm run dev
```

Open daarna http://localhost:3000.

Productieversie testen: `npm run build` en dan `npm start`.

## Online zetten op Vercel

1. Ga naar [vercel.com/new](https://vercel.com/new) en log in met GitHub.
2. Kies **Import** bij de repo `Saint-agnecy`. Vercel herkent Next.js vanzelf, je hoeft niets aan te passen.
3. Klik **Deploy**. Na ongeveer een minuut staat de site live op een `.vercel.app`-adres.
4. Elke push naar `main` zet daarna automatisch een nieuwe versie live.

### Domein saintagency.nl koppelen

1. In Vercel: **Project → Settings → Domains**, voeg `saintagency.nl` en `www.saintagency.nl` toe.
2. Vercel toont welke DNS-records nodig zijn. Zet die bij Hostnet (DNS-beheer):
   - `A`-record voor `@` naar het IP-adres dat Vercel toont (meestal `76.76.21.21`)
   - `CNAME` voor `www` naar `cname.vercel-dns.com`
3. **Laat de MX- en TXT-records staan**, die zijn voor de mail via Google Workspace.

### Formulieren laten mailen (optioneel)

Zonder instellingen openen de formulieren het mailprogramma van de bezoeker met alles ingevuld. Wil je dat berichten direct in je inbox komen:

1. Maak een gratis account op [resend.com](https://resend.com) en verifieer het domein `saintagency.nl`.
2. Zet in Vercel onder **Settings → Environment Variables**:
   - `RESEND_API_KEY` = je Resend API-sleutel
   - optioneel `CONTACT_TO` (standaard thijmen@saintagency.nl) en `CONTACT_FROM`
3. Redeploy.

## Inhoud aanpassen

- Alle diensten (titel, teksten, punten, categorie) staan in `lib/services.ts`. Elke dienst krijgt vanzelf een pagina op `/diensten/<slug>`, en verschijnt in het menu, de footer en het formulier.
- Overige lijsten (stappen, voor wie, FAQ, formulieropties) staan in `lib/site.ts`.
- Koppen en lopende tekst per sectie staan in `app/page.tsx`.
- Kleuren en lettertypes staan bovenaan `app/globals.css` (`--green`, `--bg`, enzovoort).
- De Open Graph-afbeelding (preview bij delen) is `app/opengraph-image.png` (1200×630).

## Structuur

```
app/                 homepage, /diensten en /diensten/<slug>, 404, SEO, sitemap, API-route voor het formulier
components/          header, footer, logo, FAQ, formulier, scroll-animatie
lib/site.ts          content
```

`/contact` stuurt door naar het formulier op de homepage.

## Animaties

Rustig: blokken komen zacht omhoog als ze in beeld scrollen. Met `prefers-reduced-motion` staat dat uit.
