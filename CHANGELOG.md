# CHANGELOG — Branch `professional-enhancement` (sobre V4.1)

Fecha: 2026-12-02  
Base: `v4.1` (`f693ad8cb378fc7b625a735012a46bef9e9f850f`)

---

## Pendiente de release — Vercel Web Analytics (sobre `v4.1`)
- Instalado `@vercel/analytics`; `components/analytics.tsx` monta el componente oficial (carga diferida) solo con `NEXT_PUBLIC_ANALYTICS=vercel`.
- Eventos personalizados (requieren Vercel Pro/Enterprise) detrás de un segundo opt-in `NEXT_PUBLIC_ANALYTICS_EVENTS=1`; payload sin PII (`locale`, `slug`, `location`, `category`).
- CSP Report-Only: eliminado `upgrade-insecure-requests`; eliminados hosts externos de analytics en producción (se usa `/_vercel/insights/*` same-origin); `va.vercel-scripts.com` solo en desarrollo.

---

## Resumen de cambios implementados

### Performance Mobile y Arquitectura Cliente
- **Eliminación de runtime cliente `next-intl` (-46.6 KB):** reemplazados `<NextIntlClientProvider>` y `@/i18n/navigation` en componentes/páginas por `next/link` y `next/navigation` + cookie `NEXT_LOCALE` en `components/locale-switch.tsx`.
- **Eliminación de `lucide-react` en bundle cliente:** reemplazados íconos de `Nav`, `ThemeToggle`, `AskMartin` y `components/section-icons.tsx` por SVGs inline livianos.
- **Reducción de Flight payload (`self.__next_f`):** `Nav`, `ContactForm`, `ProjectCard`, `WorkCatalog` y `AskMartinGate` ahora reciben solo las propiedades estrictamente necesarias (en lugar del objeto completo `LocaleCopy`) y `ContactForm` recibe `endpoint` por prop para no importar `content/shared.ts` en Home.
- **Carga diferida de Ask Martin AI (`components/ask-martin-gate.tsx`):** lazy-load dinámico (`ssr: false`) diferido vía `requestIdleCallback`; en producción deshabilitada no se descarga el chunk ni se dispara `fetch("/api/chat")` al montar.
- **Hidratación optimizada en `Nav`:** `IntersectionObserver` diferido con `requestIdleCallback` y sincronización de scroll vía `requestAnimationFrame`.
- **Ancla `#contacto` estable:** quitado `mh-defer-paint` (`content-visibility: auto`) de `#contacto` para evitar saltos de desplazamiento al navegar o enviar el formulario.

### Casos de Estudio, Media Opcional y Credibilidad
- **Casos de estudio profundizados (`content/types.ts`, `content/es.ts`, `content/en.ts`, `app/[locale]/work/[slug]/page.tsx`):** añadidos `objective`, `architecture`, `architectureSteps`, `features`, `technicalDecisions`, `challenges`, `deliverableStatus` y `attributionNote` con información verificada del repositorio, sin repetir resúmenes de tarjetas. Añadida navegación secuencial `Caso anterior` / `Siguiente caso`.
- **Soporte opcional de video (`lib/assets.ts`, `components/project-video.tsx`):** detección de `demo.webm`/`demo.mp4`, `poster.webp` y `captions.{es,en}.vtt`; reproducción bajo demanda con `aspect-video` y carga diferida sin mostrar reproductores vacíos cuando no hay archivos reales.
- **Credibilidad y CV (`content/shared.ts`, `app/[locale]/page.tsx`, `lib/assets.ts`):** tags de tecnologías confirmadas por rol en Experiencia (`Garantizar SGR`, `NextCommerce`, `Ernst & Young`); tipos y soporte condicional para `certifications` y `recommendations` (arrays vacíos hasta confirmación); integración `Martin-Hacker-CV-ES.pdf` / `EN` con `download` y tracking opcional en Hero y Sobre mí.

### Ask Martin AI, Analytics, Seguridad, Contacto y SEO
- **Rate limiting distribuido fail-closed y cuotas diarias (`lib/rag/rate-limit.ts`, `lib/rag/chat.ts`, `app/api/chat/route.ts`):** pipeline REST atómico contra Upstash Redis (`SET ... PX ... NX`, `INCR`, `PTTL`), obligatorio y fail-closed en producción (sin fallback a memoria ni bypass por flags faltantes), límites por minuto, diarios por IP y diarios globales, extracción de IP desde cabeceras de borde confiables (`x-vercel-forwarded-for`, `x-real-ip`), validación de `Origin`/`Sec-Fetch-Site`/`Content-Type: application/json`, límite exacto en bytes UTF-8 (`8 KB` / `413`), saneamiento de historial, scrubbing de salida y cabeceras `no-store`/`noindex`. `AI_MOCK` sigue bloqueado fuera de dev/testing local.
- **Analytics opcionales (`components/analytics.tsx`):** tracking delegado no intrusivo (`cv_download`, `contact_cta_click`, `contact_submit_success`, `project_case_click`, `project_live_click`, `project_video_play`, `catalog_filter_change`, `social_*`, `assistant_*`) inactivo por defecto salvo `NEXT_PUBLIC_ANALYTICS=vercel`, sin PII.
- **Seguridad (`next.config.ts`, `app/robots.ts`):** añadida `Content-Security-Policy-Report-Only` compatible con SSG, cabeceras `no-store`/`noindex` en `/api/*`, y `noindex` en `VERCEL_ENV=preview`.
- **Formulario de contacto (`components/contact-form.tsx`):** protección anti doble envío (`inFlightRef`), timeout de 15s (`AbortController`), distinción error de proveedor vs error de red, limpieza de errores al editar y protección segura pre-hidratación (`useSyncExternalStore`).
- **SEO (`app/[locale]/work/page.tsx`, `app/[locale]/work/[slug]/page.tsx`, `components/json-ld.tsx`):** agregados `generateMetadata` con `alternates.canonical` y `hreflang` propios en catálogo y casos de estudio, y ampliado `Person` JSON-LD con `worksFor`, `alumniOf`, `inLanguage` y `knowsAbout` confirmados.

### Documentación y Testing
- Ampliados tests unitarios (`27/27` en Vitest) y E2E cross-browser (`36/36` en Playwright Chromium/Firefox/WebKit).
- Generados `PROFESSIONAL-AUDIT.md`, `CASE-STUDY-CONTENT.md`, `CV-DRAFT-ES.md`, `CV-DRAFT-EN.md`, `AI-PRODUCTION-PLAN.md`, `PERFORMANCE-REPORT.md`, `SECURITY-REVIEW.md`, `TEST-RESULTS.md`, `OWNER-ACTIONS.md` y `CHANGELOG.md`.
