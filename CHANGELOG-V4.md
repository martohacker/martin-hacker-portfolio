# CHANGELOG V4

Rama: `v4`. Base: V3.1 visualmente aprobada.

## Contenido e identidad

- Posicionamiento Full Stack (empresarial, web, APIs, integraciones, automatización, IA aplicada) sin reducir el perfil a “solo IA”.
- Copy ES/EN del hero y Sobre mí revisado.
- Casos existentes enriquecidos en corpus RAG (role/context/problem/solution cuando existen).

## Proyectos y media

- Capturas reales WebP de sitios públicos verificados: DyS, ArcoIris, BereSoft (`public/work/{slug}/`).
- Catálogo `/work` con filtros por categoría y query `?cat=`.
- Featured set sin cambios: DyS, chatbot RAG, ArcoIris.

## Ask Martin AI

- Recuperación local sobre corpus tipado.
- `/api/chat` GET disponibilidad + POST con rate limit, validación y timeout.
- LLM opcional vía `AI_API_KEY` (OpenAI-compatible).
- `AI_MOCK=1` para pruebas locales.
- UI flotante solo si el endpoint reporta `available: true`.

## CV / SEO / seguridad

- Detección de PDF ES/EN con nombres profesionales.
- Headers de seguridad básicos en `next.config.ts`.
- Analytics opcional documentado (sin dependencia obligatoria).
- Documentación V4 + `OWNER-ACTIONS.md`.
