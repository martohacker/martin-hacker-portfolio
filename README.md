# Martin Hacker — Portfolio V3

Sitio en Next.js (App Router), TypeScript y Tailwind. Estética Linear/Vercel, i18n ES/EN, dark/light. Deploy previsto en Vercel.

## Desarrollo

```bash
npm install
npm run dev
```

- `npm run test` — schema de contenido y corpus RAG
- `npm run test:e2e` — Playwright (requiere `npx playwright install chromium`)
- `npm run build`

Rutas: `/es`, `/en`, `/es/work/[slug]`.

## Deploy (Vercel)

Importá el repo en [Vercel](https://vercel.com/new). El build usa `next build` y el host detecta `VERCEL_PROJECT_PRODUCTION_URL`. Opcional: `NEXT_PUBLIC_SITE_URL` (URL canónica, sin slash final).

El asistente RAG no está conectado: `POST /api/chat` responde 501. Ver `docs/rag-api.md`.

## Contenido

Copy en `content/es.ts` y `content/en.ts`. URLs y slugs en `content/shared.ts`. No inventar proyectos ni métricas.

Assets que faltan: ver `PENDING_ASSETS.md`.

El sitio vanilla anterior quedó en `legacy/`.
