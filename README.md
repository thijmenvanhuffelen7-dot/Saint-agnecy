# Saint Agency — website

Website van Saint Agency, e-mailmarketingbureau voor webshops. Gebouwd met Next.js. Eén pagina, lichte stijl; teksten staan in `lib/site.ts` en `app/page.tsx`.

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

- Alle teksten, diensten, FAQ, cases en een eventuele klantquote staan in `lib/site.ts`.
- Het blok **Resultaten** toont een placeholder tot je de eerste case in `lib/site.ts` zet. Zo staat er nooit nep-inhoud online.
- Foto's bij cases zet je in `public/cases/` (verhouding 4:5, bijvoorbeeld 1200×1500) en verwijs je naar via `image`.
- De Open Graph-afbeelding (preview bij delen) is `app/opengraph-image.png` (1200×630).

## Structuur

```
app/                 pagina's (home, diensten, contact), SEO, sitemap, API-route
components/          header, footer, cursor, magnetische knoppen, animaties, formulieren
lib/site.ts          alle content
public/cases/        afbeeldingen van cases
```

## Animaties

- Koppen schuiven woord voor woord omhoog (bij laden en bij scrollen)
- Smooth scrolling met Lenis, elementen faden in met GSAP ScrollTrigger
- Custom cursor (blauwe stip) die groeit boven links en knoppen, alleen op apparaten met muis
- Magnetische knoppen, hover-zoom op cases, oneindige marquee
- Zwarte fade tussen pagina's en lichte film grain
- Met `prefers-reduced-motion` staan alle bewegingen uit
