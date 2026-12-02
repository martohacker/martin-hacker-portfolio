# Resultados de Pruebas — Branch `professional-enhancement`

Fecha de ejecución: 2026-12-02  
Entorno: Windows 10 (`win32`), Node `v24.14.1`, Next.js `16.4.6` (Turbopack), rama `professional-enhancement`.

---

## 1. Resumen de ejecución técnica

| Verificación | Alcance | Resultado | Evidencia / Notas |
|---|---|---|---|
| **ESLint (`npm run lint`)** | Código completo TS/TSX | **PASS (0 errores, 0 warnings)** | Verificado tras los últimos cambios. |
| **TypeScript (`npx tsc --noEmit`)** | Strict typecheck | **PASS (0 errores)** | Verificado tras los últimos cambios. |
| **Vitest (`npm test`)** | 4 archivos / **27 tests** | **PASS (27/27)** | `content.test.ts`, `assets.test.ts`, `retrieve.test.ts`, `chat.test.ts` (incluye cuotas diarias, `sanitizeHistory`, obligatoriedad incondicional y fail-closed de Upstash en producción, `getProjectVideo` y deduplicación de media). |
| **Production Build (`npm run build`)** | 21 rutas App Router | **PASS** | Compiló en `971 ms`–`1.2s`, `21/21` páginas generadas; todas las rutas `/es`, `/en`, `/work` y `/work/[slug]` preservadas como **SSG (`●`)**. |
| **Playwright Chromium** | 12 tests E2E | **PASS (12/12)** | Incluyó validación ES/EN, Formspree mocks, responsive 320–1440px, CSP 0 violaciones, casos/filtros y Ask Martin mock API. |
| **Playwright Firefox** | 12 tests E2E | **PASS (12/12)** | Misma batería completa en Firefox. |
| **Playwright WebKit** | 12 tests E2E | **PASS (12/12)** | Misma batería completa en WebKit (total **36/36 passed en 58.8s**). |
| **Runtime `next start` (Ask Martin OFF + Preview)** | `/es`, `/en`, `/es/work`, `/api/chat`, `/robots.txt` | **PASS** | `Ask Martin AI` ausente en DOM (`0` botones), `0` peticiones a `/api/chat`, `GET /api/chat` `{ available: false }`, `POST /api/chat` `503`, `0` errores de consola/red/CSP; bajo `VERCEL_ENV=preview`: `X-Robots-Tag: noindex, nofollow` y `robots.txt` `Disallow: /`. |
| **`npm audit`** | Dev + Prod | **PASS (0 vulnerabilidades)** | Verificado sin vulnerabilidades reportadas. |
| **`npm audit --omit=dev`** | Solo Producción | **PASS (0 vulnerabilidades)** | Verificado sin vulnerabilidades reportadas. |
| **Lighthouse Mobile x3 (`next start`)** | `http://127.0.0.1:3306/es` | **PASS (99 / 100 / 100)** | TBT: `138 ms` / `47 ms` / `80 ms`; LCP: `976–1031 ms`; CLS: `0`; A11y: `100`; BP: `100`. |
| **Lighthouse Desktop (`next start`)** | `http://127.0.0.1:3306/es` | **PASS (99)** | LCP: `647 ms`; TBT: `0 ms`; CLS: `0.00008`; A11y: `100`; BP: `100`. |
| **Lighthouse Caso Mobile** | `/es/work/dys-importadora` | **PASS (100)** | LCP: `1442 ms`; TBT: `40 ms`; CLS: `0.0006`. |

---

## 2. Cobertura específica verificada

### A. Formulario de contacto (con mocks en Chromium, Firefox y WebKit)
- Validación cliente de campos obligatorios (`Nombre`/`Name`, `Email`, `Mensaje`/`Message`) en **ES y EN**, con foco automático al primer campo inválido y limpieza de error al editar.
- **Envío exitoso (HTTP 200 mock):** muestra mensaje de éxito, resetea campos y limpia errores.
- **Prevención de envíos duplicados:** doble clic rápido durante respuesta lenta (`150 ms`) dispara **exactamente 1 petición** (`requests === 1`) y deshabilita el botón con estado `"Enviando…"`.
- **Error del proveedor (HTTP 500 mock):** muestra mensaje controlado de fallo del formulario sin borrar lo escrito.
- **Error de red (`route.abort("failed")`):** muestra mensaje específico de error de conexión (`networkError`).
- **Protección antispam (honeypot `company`):** si el campo oculto tiene valor, **0 peticiones** llegan al proveedor.
- **Envío real:** **NO se ejecutó** ningún envío real a Formspree (`https://formspree.io/f/xojpbybz`), respetando la restricción de no enviar mensajes sin autorización.

### B. Idiomas, temas, responsive y CSP
- Probados ambos idiomas (`/es`, `/en`) y toggle de tema claro/oscuro (`html` con clase `.dark` / `.light`).
- Probados viewports **320px, 390px, 768px, 1024px y 1440px**: **0 desbordes horizontales** (`scrollWidth <= innerWidth + 1`).
- Verificación de eventos `securitypolicyviolation` bajo `Content-Security-Policy-Report-Only`: **0 violaciones**.
- Verificación SEO de tags `<link rel="canonical">` y `<link rel="alternate" hreflang="...">` diferenciados en `/es/work` y `/en/work/dys-importadora`.
- Verificación de casos de estudio profundizados (`architectureSteps`, `features`, navegación `Siguiente caso`) y ausencia de etiquetas `<video>` vacías mientras no existan archivos MP4/WebM reales.

---

## 3. Comparación V4.1 vs `professional-enhancement`

| Suite | V4.1 (`TEST-RESULTS.md` previo) | `professional-enhancement` |
|---|---|---|
| Vitest | 23/23 | **27/27** |
| Playwright (Chromium / Firefox / WebKit) | 30/30 | **36/36** |
| Lighthouse Mobile Perf (local `next start`) | 99–100 (TBT 42–146 ms) | **99–100 (TBT 47–138 ms, mediana 80 ms)** |
| Lighthouse Mobile Perf (prod V4.1 baseline) | 87–96 (TBT 234–483 ms) | Pendiente medir tras deploy autorizado (con `-46.6 KB` `next-intl`, `-100%` `lucide-react` y `AskMartin` diferido fuera de carga inicial) |

---

## 4. Pruebas no ejecutadas / pendientes de autorización

- **Prueba real única en Formspree (`xojpbybz`):** no ejecutada automáticamente (requiere autorización del propietario; ver instrucciones en `OWNER-ACTIONS.md`).
- **Lighthouse sobre URL real de Vercel Preview/Production:** no ejecutada porque no se hizo push ni deploy automático de esta rama.
- **Pruebas con `AI_API_KEY` real + Upstash Redis real:** las pruebas de `/api/chat` en CI/E2E corren con `AI_MOCK=1` y limitador en memoria; una prueba real con Upstash/LLM queda pendiente para Preview autorizado.
