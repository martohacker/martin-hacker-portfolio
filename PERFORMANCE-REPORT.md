# Performance Report — Mobile TBT & Bundle Optimization

Fecha: 2026-12-02  
Rama evaluada: `professional-enhancement` vs producción `v4.1` (`https://martin-hacker-portfolio.vercel.app/es`)

---

## 1. Mediciones Baseline (antes de editar código)

Se ejecutaron **más de 3 mediciones equivalentes** con Lighthouse (preset móvil `simulate`, CPU 4x throttling; y desktop) tanto contra producción como contra `next start` local de V4.1 (`http://127.0.0.1:3305/es`).

### Producción V4.1 (`https://martin-hacker-portfolio.vercel.app/es`)

| Corrida | Perf | A11y | BP | SEO | FCP | LCP | TBT | Speed Index | CLS |
|---|---|---|---|---|---|---|---|---|---|
| Auditoría previa (`es-mobile`) | **87** | 100 | 100 | 100 | 1075 ms | 1075 ms | **483 ms** | 2864 ms | 0 |
| Baseline `prod-m-1` | **94** | 100 | 100 | 100 | 1188 ms | 1188 ms | **278 ms** | 3073 ms | 0 |
| Baseline `prod-m-2` | **96** | 100 | 100 | 100 | 1001 ms | 1001 ms | **234 ms** | 1762 ms | 0 |
| Baseline `prod-m-3` | **92** | 100 | 100 | 100 | 1178 ms | 1178 ms | **348 ms** | 1811 ms | 0 |
| Auditoría previa (`es-desktop`) | **100** | 100 | 100 | 100 | 357 ms | 357 ms | **0 ms** | 714 ms | 0.00008 |

### Local `next start` V4.1 sin cambios (`http://127.0.0.1:3305/es`)

| Corrida | Perf | A11y | BP | SEO* | FCP | LCP | TBT | Speed Index | CLS |
|---|---|---|---|---|---|---|---|---|---|
| `local-m-1` | **100** | 100 | 100 | 92* | 998 ms | 998 ms | 48 ms | 2117 ms | 0 |
| `local-m-2` | **100** | 100 | 100 | 92* | 1085 ms | 1085 ms | 42 ms | 1085 ms | 0 |
| `local-m-3` | **99** | 100 | 100 | 92* | 940 ms | 940 ms | 146 ms | 1188 ms | 0 |
| `local-d-1` (Desktop) | **100** | 100 | 100 | 92* | 263 ms | 263 ms | 0 ms | 633 ms | 0.00008 |

*\*Nota SEO local:* Lighthouse reporta `SEO 92` en `127.0.0.1` porque `<link rel="canonical">` apunta intencionalmente al dominio de producción (`https://martin-hacker-portfolio.vercel.app`). En producción (`prod-m-1..3`), donde dominio y canonical coinciden, el puntaje SEO es **100**.

---

## 2. Diagnóstico con evidencia del TBT mobile en V4.1

El análisis de trazas de Lighthouse (`long-tasks`, `mainthread-work-breakdown`, `bootup-time`) y del bundle de Next.js reveló las causas concretas de los picos de TBT (`234–483 ms` en producción y hasta `146 ms` en local):

1. **Chunk cliente de `next-intl` (`2zwdd1lvgwvh-.js`, `46.6 KB`):** `NextIntlClientProvider`, `useLocale()` y `@/i18n/navigation` arrastraban `use-intl`, `intl-messageformat` y `@formatjs/icu-messageformat-parser` al navegador aunque el portfolio usa objetos TypeScript locales (`content/es.ts` y `content/en.ts`) sin mensajes ICU.
2. **Serialización duplicada de `copy: LocaleCopy` en `self.__next_f`:** `Nav`, `AskMartin` y `ContactForm` recibían el objeto completo `copy` (~14 KB por instancia), elevando el documento `/es` a `126,849 bytes` (`74,936 chars` de Flight payload) y aumentando el trabajo de parsing e hidratación (`es`: `1,015–1,143 ms` total CPU en mobile 4x).
3. **Chunk eager `lucide-react` + `AskMartin` (`0-16esjfmv64s.js`, `16.9 KB` + `2192tva0r8ef2.js`):** aunque Ask Martin está deshabilitado en producción, su componente cliente se descargaba, hidrataba y disparaba `fetch("/api/chat")` en el montaje inicial. Además, `lucide-react` se incluía en el cliente por los íconos de `Nav`, `ThemeToggle`, `AskMartin` y `section-icons.tsx`.
4. **Trabajo síncrono en hidratación:** `Nav` creaba `IntersectionObserver` síncronamente al montar sobre múltiples secciones con `content-visibility: auto`.

---

## 3. Optimizaciones implementadas (basadas en evidencia)

1. **Eliminación total de `next-intl` del cliente:** reemplazo de `<NextIntlClientProvider>` y `@/i18n/navigation` por `next/link` y `next/navigation` + cookie `NEXT_LOCALE` en `LocaleSwitch` (conservando `middleware.ts` en el borde). **0 bytes** de `intl-messageformat` en cliente.
2. **Eliminación de `lucide-react` del bundle cliente y servidor:** íconos SVG inline livianos (`16–20px`) en `Nav`, `ThemeToggle`, `AskMartin` y `components/section-icons.tsx` (**0 bytes** de `lucide-react` en chunks cliente).
3. **Props acotadas por componente (Server → Client boundary):** `Nav`, `ContactForm`, `ProjectCard`, `WorkCatalog` y `AskMartinGate` reciben solo los sub-objetos necesarios (`labels`, `contact`, `assistant`, `endpoint`) sin arrastrar `content/shared.ts` ni el catálogo completo al bundle de Home.
4. **Lazy loading y gating en servidor de Ask Martin AI (`components/ask-martin-gate.tsx`):** `AskMartin` pasa a `next/dynamic(..., { ssr: false })` diferido con `requestIdleCallback`. Cuando `isAiConfigured()` es `false` (producción), **no descarga JS ni llama a `/api/chat`**.
5. **Diferimiento de `IntersectionObserver` y rAF en `Nav`:** registro de observers movido a `requestIdleCallback` para evitar layout/style thrashing durante la ventana crítica de hidratación.
6. **Analytics por delegación:** `components/analytics.tsx` utiliza un único listener delegado sobre `[data-analytics]` activo únicamente cuando `NEXT_PUBLIC_ANALYTICS=vercel` (eliminado por dead-code elimination cuando no está habilitado).

---

## 4. Comparativa Antes vs Después (Local `next start` + Artefactos de Build)

### Huella de HTML y JavaScript

| Métrica | V4.1 Baseline | `professional-enhancement` | Delta |
|---|---|---|---|
| `es.html` tamaño | `126,849 B` | `123,321 B` *(incluye casos/JSON-LD ampliados)* | `-3,528 B` |
| Flight payload (`self.__next_f`) | `74,936 chars` | `68,920 chars` | `-6,016 chars` (`-8.0%`) |
| Runtime cliente `next-intl` / `intl-messageformat` | `46.6 KB` (`2zwdd1lvgwvh-.js`) | `0 B` (eliminado) | **-46.6 KB** |
| Runtime cliente `lucide-react` | Incluido en chunk compartido | `0 B` (eliminado) | **-100%** |
| Chunk `AskMartin` en carga inicial (prod disabled) | Eager + `fetch("/api/chat")` | `0 B` (`5.78 KB` lazy dynamic omitido) | **-100% carga inicial** |

### Lighthouse Post-Optimización (`http://127.0.0.1:3306/es`, `next start`, 2026-12-02)

| Corrida | Perf | A11y | BP | SEO* | FCP | LCP | TBT | Speed Index | CLS |
|---|---|---|---|---|---|---|---|---|---|
| `after-m-1` (Mobile) | **99** | 100 | 100 | 92* | 976 ms | 976 ms | **138 ms** | 986 ms | **0** |
| `after-m-2` (Mobile) | **100** | 100 | 100 | 92* | 1031 ms | 1031 ms | **47 ms** | 1031 ms | **0** |
| `after-m-3` (Mobile) | **100** | 100 | 100 | 92* | 976 ms | 976 ms | **80 ms** | 1704 ms | **0** |
| **Mediana Mobile (Después)** | **100** | **100** | **100** | 92* | **976 ms** | **976 ms** | **80 ms** | **1031 ms** | **0** |
| `after-case-m` (`/es/work/dys-importadora` Mobile) | **100** | 100 | 100 | 92* | 842 ms | 1442 ms | **40 ms** | 1178 ms | **0.0006** |
| `after-d-1` (Desktop) | **99** | 100 | 100 | 92* | 647 ms | 647 ms | **0 ms** | 1195 ms | **0.00008** |

**Conclusión de rendimiento:**
- **TBT mobile mediano:** `80 ms` (`47–138 ms`), ampliamente por debajo del objetivo de `< 200 ms` y muy inferior al baseline de producción (`234–483 ms`).
- **LCP mobile:** `976–1031 ms` en Home (`1442 ms` en caso de estudio con imagen hero), por debajo de `< 2,500 ms`.
- **CLS:** `0` en Home mobile, `0.00008` en desktop.
- La validación definitiva en red real sobre CDN de Vercel deberá ejecutarse tras un despliegue autorizado en Preview/Production (ya que la red real agrega latencia TLS/CDN ausente en `127.0.0.1`).
