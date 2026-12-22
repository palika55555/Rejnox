# REJNOX — digitálny web (rejnox.sk)

Statický web REJNOX: tvorba a správa webov pre firmy, vlastná aplikácia
Lehoty a nastavenie dopytov a recenzií (Dopytový asistent verzia 1).

- `public/index.html` — celý web v jednom self-contained HTML súbore
  (export artifactu `weby-a-digitalne-sluzby-pre-firmy`).
- `public/ochrana-osobnych-udajov.html` — samostatná podstránka
  ochrany osobných údajov (/ochrana-osobnych-udajov).
- `public/404.html`, `public/robots.txt`, `public/sitemap.xml`,
  `public/og.svg` — chybová stránka, SEO súbory a OG obrázok.
- `src/index.js` — Worker: `POST /api/dopyt` odošle dopyt z formulára
  cez Cloudflare Email Sending zo support@rejnox.sk na overenú
  destination adresu.
- `wrangler.jsonc` — Cloudflare Worker `rejnox`, statické súbory z `public/`.
- Build: `npm run build` (statický web, nič sa nebuilduje),
  deploy: `npx wrangler deploy`.

Pôvodný gym Rejnox (Flutter app + Next webapp) bol nahradený 2026-12-22.
Starý stav je v histórii repozitára v commite 54f388b3003aeab6f59222362a965d833f428d6a.
