# Security Review — Portfolio Martin Hacker (`professional-enhancement`)

Fecha: 2026-12-02  
Alcance: Análisis de CSP, origen real de CORS (`Access-Control-Allow-Origin: *`), endpoints API, dependencias npm y riesgo histórico `ebd0f92`.

---

## 1. Hallazgo: `Access-Control-Allow-Origin: *` en respuestas HTML

### Investigación realizada
Se inspeccionaron las cabeceras HTTP de producción (`https://martin-hacker-portfolio.vercel.app`) y las de la aplicación local (`next start`):
- En **producción (Vercel Edge CDN)**, rutas prerenderizadas estáticas como `/es`, `/en`, `/sitemap.xml` y assets en `/work/.../*.webp` devuelven `access-control-allow-origin: *` junto a `x-vercel-cache: HIT`.
- En **local (`next start`)**, ni `/es` ni `/api/chat` emiten `Access-Control-Allow-Origin` en absoluto (verificado inspeccionando directamente las cabeceras HTTP de respuesta).
- En **producción**, la ruta serverless `/api/chat` **tampoco** emite `Access-Control-Allow-Origin: *`.

### Conclusión técnica
- El header `Access-Control-Allow-Origin: *` observado en HTML y assets públicos proviene de la **capa de infraestructura CDN de Vercel para archivos estáticos prerenderizados**, no del código Next.js.
- En páginas HTML públicas estáticas sin cookies de sesión privadas ni autenticación, `Access-Control-Allow-Origin: *` **no constituye una vulnerabilidad explotable por sí misma** (los datos publicados ya son públicos).
- Donde sí importa restringir origen es en endpoints con estado, APIs o futuras acciones autenticadas:
  - En `app/api/chat/route.ts` se agregó validación explícita de `Origin` (`isSameOriginRequest`) para rechazar peticiones `POST` cross-site desde navegadores (`403 Forbidden`), `Vary: Origin`, `Cache-Control: no-store, max-age=0` y `X-Robots-Tag: noindex, nofollow`.
  - Si el propietario desea igualmente suprimir `Access-Control-Allow-Origin: *` en rutas HTML en Vercel, puede evaluarse una regla de headers en `vercel.json` sobre `/(es|en)(.*)` después de verificar en Preview que no afecta prefetching ni OG crawlers (no se aplicó a ciegas para evitar romper caché/assets sin prueba en Preview).

---

## 2. Hallazgo: Content Security Policy (CSP)

### Análisis con Next.js 16 (SSG + `next-themes`)
Según la guía oficial local de Next.js (`node_modules/next/dist/docs/01-app/02-guides/content-security-policy.md`):
- Utilizar **CSP con `nonce`** requiere renderizado **dinámico** por solicitud (`proxy.ts`/`connection()`), deshabilitando la generación estática (SSG) y el cacheo en Edge CDN (impactando directamente LCP/TTFB/TBT).
- Por eso, para este portfolio estático SSG se diseñó e incorporó en `next.config.ts` una política **`Content-Security-Policy-Report-Only`** que conserva `● (SSG)` en las 21 páginas estáticas.

### Política configurada (`next.config.ts`)
```text
default-src 'self';
script-src 'self' 'unsafe-inline' [+'unsafe-eval' y https://va.vercel-scripts.com solo en desarrollo];
style-src 'self' 'unsafe-inline';
img-src 'self' data: blob:;
font-src 'self';
media-src 'self';
connect-src 'self' https://formspree.io;
form-action 'self' https://formspree.io;
object-src 'none';
base-uri 'self';
frame-ancestors 'self';
```

### Excepciones documentadas
1. **`script-src 'unsafe-inline'`:** requerido actualmente por los scripts inline de hidratación/Flight de Next.js en páginas SSG y el script inline anti-FOUC de `next-themes` (`ThemeProvider`).
2. **`style-src 'unsafe-inline'`:** requerido por estilos inline dinámicos de `next/image` y diálogos/themes.
3. **`script-src 'unsafe-eval'`:** habilitado **únicamente** cuando `NODE_ENV === "development"` para stacks de depuración de React; **ausente en producción**.
4. **`connect-src` y `form-action https://formspree.io`:** necesario para el envío del formulario de contacto.
5. **Vercel Web Analytics (opcional):** en producción el script y los envíos usan `/_vercel/insights/*` (same-origin, cubierto por `'self'`), por lo que no se agregan hosts externos. `va.vercel-scripts.com` solo se permite en desarrollo (modo debug). `upgrade-insecure-requests` fue eliminado de la política Report-Only porque Chrome lo ignora en ese modo y emitía una advertencia.

### Validación
- La prueba automatizada en Playwright (Chromium, Firefox y WebKit) registró el evento `securitypolicyviolation` durante la navegación completa y **reportó 0 violaciones**.
- **Siguiente paso tras validar en Preview:** si los reportes/consola en Vercel Preview siguen en 0 violaciones, el propietario puede promover `Content-Security-Policy-Report-Only` a `Content-Security-Policy` (enforcing).

---

## 3. Otras cabeceras y endurecimiento aplicado

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `X-Frame-Options: SAMEORIGIN`
- `poweredByHeader: false`
- `/api/:path*`: `Cache-Control: no-store, max-age=0`, `X-Robots-Tag: noindex, nofollow`, `Vary: Origin`.
- Entornos `VERCEL_ENV === "preview"`: `X-Robots-Tag: noindex, nofollow` + `robots.ts` `Disallow: /` para evitar indexación de previews.

---

## 4. Riesgo histórico abierto — Commit `ebd0f92`

- **Estado:** **ABIERTO (NO RESUELTO)**.
- **Descripción:** El commit histórico `ebd0f92` en el historial Git del repositorio introdujo documentación del proyecto `BeresoApi` que contenía credenciales de acceso de demostración y un endpoint HTTP privado en puerto `8083`.
- **Estado actual del working tree:** `beresoapi-info.md` y el portfolio publicado **no contienen ni muestran** esas credenciales ni enlazan el endpoint HTTP.
- **Restricción respetada:** No se utilizaron, mostraron ni probaron dichos valores, ni se reescribió el historial Git.
- **Condición de cierre:** Este riesgo permanecerá **ABIERTO** hasta que el propietario confirme por escrito que rotó/revocó todas las contraseñas, sesiones, cuentas demo, secretos SQL Server/CI asociados en el entorno BeresoApi y validó la exposición de red del host antiguo.

---

## 5. Auditoría de dependencias (`npm audit`)

- `npm audit` (todas las dependencias): **0 vulnerabilidades**.
- `npm audit --omit=dev` (solo dependencias de producción): **0 vulnerabilidades**.
