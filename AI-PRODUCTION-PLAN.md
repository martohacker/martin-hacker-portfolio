# Ask Martin AI — Plan de Producción Seguro, Límites y Costos

Fecha: 2026-12-02  
Estado actual en código: **Deshabilitado por defecto en Vercel Preview y Production** (`isAiConfigured()` devuelve `false`, `/api/chat` devuelve `503` sin llamadas a proveedor externo, y el componente cliente no se descarga ni monta). `AI_MOCK` está bloqueado estrictamente fuera de desarrollo/testing local.

---

## 1. Arquitectura implementada en la rama `professional-enhancement`

### Flujo de petición y controles activos
1. **Gating en servidor (`app/[locale]/layout.tsx` + `lib/rag/chat.ts`):**
   - `AskMartinGate` solo descarga el chunk dinámico `AskMartin` (5.78 KB) si `isAiConfigured()` es `true` en el servidor.
   - En Vercel Production requiere **obligatoriamente** `AI_API_KEY`, `AI_ENABLE_PRODUCTION=1` y credenciales válidas de Upstash Redis (`UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN`). No es posible habilitar producción sin rate limiting distribuido.
2. **Validación de borde en `POST /api/chat` (`app/api/chat/route.ts`):**
   - Validación de `Origin` y `Sec-Fetch-Site !== "cross-site"` (bloquea `POST` cross-site desde navegadores con `403`).
   - Exige `Content-Type: application/json` (`415` en caso contrario).
   - Límite exacto en bytes UTF-8 de body (`MAX_BODY_BYTES = 8192`, responde `413`).
   - Identificación de IP priorizando cabeceras confiables de borde (`x-vercel-forwarded-for`, `x-real-ip`) antes de `x-forwarded-for`, sanitizada y acotada a 64 caracteres.
   - Validación de esquema JSON, `locale` ∈ `["es", "en"]`, `message` <= 500 caracteres y `history` saneado (máximo 8 mensajes previos, máx. 400 chars c/u, máx. 2,000 chars totales de historial).
   - Cabeceras `Cache-Control: no-store, max-age=0`, `Vary: Origin`, `X-Robots-Tag: noindex, nofollow`.
3. **Rate limiting distribuido fail-closed y cuotas diarias (`lib/rag/rate-limit.ts`):**
   - Usa un pipeline REST atómico de un solo round-trip (`SET key 0 PX windowMs NX`, `INCR key`, `PTTL key`) contra Upstash Redis REST — **sin dependencias npm ni costo fijo adicional** — para controlar tres contadores compartidos entre todas las instancias serverless:
     1. **Ventana por minuto por IP (`AI_RATE_LIMIT`, default 20 / 60s).**
     2. **Cuota diaria por IP (`AI_DAILY_LIMIT`, default 100 / día UTC).**
     3. **Tope diario global (`AI_GLOBAL_DAILY_LIMIT`, default 500 / día UTC).**
   - **Comportamiento fail-closed:** si Upstash está caído, responde error/timeout, devuelve datos malformados o falta su configuración en `VERCEL_ENV === "production"`, el endpoint **bloquea la petición (`503` `rate_limiter_unavailable`) y nunca hace fallback a memoria local**. La memoria local solo se utiliza en desarrollo/CI sin Upstash.
4. **Corpus local, grounding y protección anti-abuso (`lib/rag/corpus.ts`, `lib/rag/retrieve.ts`, `lib/rag/chat.ts`):**
   - Recuperación léxica local sobre el corpus confirmado del portfolio (cero base vectorial paga, cero lectura de archivos externos o tools).
   - Detección de prompt injection y probes de datos privados (`system prompt`, `developer prompt`, `.env`, `api_key`, `upstash_redis`, `ebd0f92`, salarios/tarifas, DNI/domicilio) tanto en el mensaje actual como en `history`.
   - Timeout de proveedor LLM (`AI_TIMEOUT_MS`, default `15000` ms) y límite de tokens de salida (`AI_MAX_OUTPUT_TOKENS`, default `350`).
   - Scrubbing de salida (`sanitizeAnswerOutput`) para bloquear fugas accidentales de patrones de tokens/claves y validación de IDs de fuentes devueltas.
   - Límite en cliente de **8 turnos por conversación** (`MAX_TURNS_PER_CHAT = 8`) antes de invitar a reiniciar.
   - Fallback a respuestas `retrieve-only` ante error transitorio del LLM (y `504` en timeout).

---

## 2. Alternativas gratuitas / de bajo costo para rate limiting distribuido

| Opción | Capa gratuita / Precio | Requisitos e integración | Evaluación |
|---|---|---|---|
| **Upstash Redis (REST API)** *(Recomendada)* | **Free tier** (10,000 comandos/día; ~500K/mes en plan gratuito actual según Upstash; pay-as-you-go $0.20 / 100K comandos si se supera). | Solo requiere crear una DB Redis en Upstash (sin tarjeta en free tier) y cargar `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` en Vercel. **Ya soportado nativamente en `lib/rag/rate-limit.ts`.** | Mejor relación simplicidad, latencia (~1–5 ms REST) y compatibilidad serverless Vercel sin SDK adicional. |
| **Vercel KV (via Upstash Marketplace)** | Replica planes de Upstash dentro del dashboard Vercel (tier gratuito disponible vía integración). | Instalación desde Marketplace de Vercel; expone variables compatibles REST. | Conveniente si se prefiere unificar todo en la cuenta Vercel; implica vincular marketplace. |
| **Vercel WAF / Edge Rate Limiting** | Incluido parcialmente en Pro/Enterprise; reglas limitadas en Hobby. | Configuración en Vercel Firewall. | No controla cuotas diarias por consumo LLM ni topes globales en tokens. |
| **Cloudflare Workers / KV / Turnstile (opcional anti-bot)** | Turnstile tiene capa gratuita amplia; KV limitado en free tier. | Requiere proxy o widget CAPTCHA en UI (fricción UX). | Útil como capa anti-bot complementaria solo si hay abuso automatizado masivo. |

*Nota sobre precios: los topes de capas gratuitas de terceros pueden cambiar por proveedor; verificar la tabla vigente de Upstash/OpenAI antes de activar en producción.*

---

## 3. Estimación de costos del proveedor LLM (si se autoriza habilitar)

Con el límite configurado de contexto + historial (~700–1,000 tokens de entrada) + `AI_MAX_OUTPUT_TOKENS=350`:
- Consumo promedio estimado por consulta: **~1,100 tokens entrada + ~200 tokens salida**.
- Con un tope global diario sugerido de **`AI_GLOBAL_DAILY_LIMIT=250`** (7,500 consultas/mes máx. en escenario de saturación constante; tráfico real habitual de portfolio ~50–300 consultas/mes):
  - **Con `gpt-4o-mini`** (~$0.15 / 1M input, ~$0.60 / 1M output):
    - 300 consultas/mes ≈ **$0.09 USD/mes**.
    - Saturando 7,500 consultas/mes (250/día todos los días) ≈ **$2.14 USD/mes**.
  - **Alternativa gratuita / menor costo:** APIs compatibles OpenAI con tier gratuito con rate limits estrictos (p. ej. Groq o Google Gemini API free tier) adaptando `AI_BASE_URL` y `AI_MODEL`, teniendo en cuenta las políticas de privacidad y límites RPM/RPD de cada tier gratuito.
  - **Hard spend limit obligatorio:** configurar tope mensual de gasto (p. ej. $5 USD) directamente en el panel del proveedor de API antes de pasar `AI_ENABLE_PRODUCTION=1`.

---

## 4. Checklist obligatorio previo a habilitar en producción

1. Crear base Upstash Redis (free tier) y configurar `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN`.
2. Configurar presupuesto máximo (hard cap) en la cuenta del proveedor LLM (`AI_API_KEY`, `AI_MODEL`, `AI_BASE_URL`).
3. Setear en Vercel Production:
   - `AI_ENABLE_PRODUCTION=1` (exige automáticamente `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN` configurados)
   - `AI_RATE_LIMIT=15` (por minuto)
   - `AI_DAILY_LIMIT=60` (por IP/día)
   - `AI_GLOBAL_DAILY_LIMIT=250` (global/día)
4. Validar en **Preview** (`AI_ENABLE_PREVIEW=1`; opcionalmente sumar `AI_REQUIRE_DISTRIBUTED_RATE_LIMIT=1` para probar Upstash en Preview) antes de promover a Production: pruebas de respuesta grounding, rechazo de prompt injection, y `429` tras exceder cuota.
5. Mantener `AI_MOCK` **no definida** en Vercel.
