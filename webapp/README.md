# REJNOX — digitálny web (rejnox.sk)

Statický web REJNOX: tvorba a správa webov, aplikácie Lehoty a MixCore Order,
automatizácia dopytov a recenzií.

- `public/index.html` — celý web v jednom self-contained HTML súbore.
- `wrangler.jsonc` — Cloudflare Worker `rejnox`, nasadzuje len statické súbory z `public/`.
- Build: `npm run build` (statický web, nič sa nebuilduje), deploy: `npx wrangler deploy`.

Pôvodný gym Rejnox (Flutter app + Next webapp) bol nahradený 2026-12-22.
Starý stav je v histórii repozitára v commite 54f388b3003aeab6f59222362a965d833f428d6a.
