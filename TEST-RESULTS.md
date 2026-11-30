# TEST-RESULTS.md — V4.1 release preparation

Fecha: 2026-11-30. Rama: `v4.1`.

## Gate de lanzamiento

| Check | Resultado |
|---|---|
| ESLint | Pass |
| `tsc --noEmit` | Pass |
| Vitest | **23/23** |
| Playwright (Chromium/Firefox/WebKit) | **30/30** |
| `next build` | Pass |
| `npm audit` | **0** |
| `npm audit --omit=dev` | **0** |

## Ask Martin (postura inicial)

Sin `AI_API_KEY` / `AI_ENABLE_*` / `AI_MOCK` en Vercel → UI oculta; `/api/chat` no consume proveedor (503 si POST).

## Formspree

Endpoint configurado en código (`formspree.io/f/xojpbybz`). Validación UI cubierta por e2e. **Sin envío real** en esta corrida.

## Limitaciones

- SEO/canonical definitivos dependen de `NEXT_PUBLIC_SITE_URL` + dominio.
- Riesgo histórico `ebd0f92` abierto hasta rotación confirmada.
- Sin CV PDF → CTA Contacto.
