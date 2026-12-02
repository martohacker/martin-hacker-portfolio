# Acciones Pendientes del Propietario — Priorizadas

Documento único consolidado con todas las confirmaciones, decisiones y pasos manuales pendientes antes y después de promover `professional-enhancement`.  
*Nota: Ninguna acción realiza commit, push, merge, deploy ni contratación de servicios automáticamente.*

---

## P0 — Críticas de seguridad y validación antes de publicar

1. **Rotar y confirmar cierre del riesgo histórico `ebd0f92` (BeresoApi):**
   - Rotar/revocar contraseñas de login demo de `BeresoApi`, invalidar sesiones activas y verificar que no se reutilizaron credenciales en SQL Server ni en secrets/CI del repo `BeresoApi`.
   - Confirmar firewall/exposición del antiguo endpoint HTTP en puerto `8083`.
   - Confirmar por escrito cuando la rotación esté completada para poder marcar el riesgo como cerrado.

2. **Revisar y autorizar el manejo de esta rama (`professional-enhancement`):**
   - Revisar cambios locales (`git status` / `git diff`).
   - Autorizar expresamente cuándo desplegar a **Vercel Preview** (sujeto a confirmación del pendiente `ebd0f92`) y luego validar Preview antes de promover a Production.

---

## P1 — Contenido, credibilidad y confirmaciones profesionales

3. **Aprobar e incorporar los CVs definitivos (ES y EN):**
   - Revisar `CV-DRAFT-ES.md` y `CV-DRAFT-EN.md` y resolver los ítems `[CONFIRMAR]` (fechas de BereSoft e Inteligencia Legal, si incluir teléfono en PDF público, si sumar TypeScript/Tailwind CSS, título/estado UADE).
   - Exportar los PDFs finales aprobados como:
     - `public/cv/Martin-Hacker-CV-ES.pdf`
     - `public/cv/Martin-Hacker-CV-EN.pdf`
   - Una vez guardados ahí, los botones de descarga en **Hero** y **Sobre mí** se activan automáticamente (hoy siguen ocultos mostrando el CTA a Contacto).

4. **Confirmar datos técnicos de casos de estudio (`CASE-STUDY-CONTENT.md`):**
   - **DyS Importadora:** confirmar que la UI pública actual en `dys-importadora.com` corresponde a tu desarrollo (y si hubo cambios posteriores de terceros).
   - **BeresoApi:** aclarar la discrepancia documental histórica entre `.NET Core, C#` (en `ebd0f92`) y `Java, Spring Boot, SQL Server, REST API` (en `beresoapi-info.md` y versión actual).
   - **Proyectos privados (`chatbot-inmobiliario-rag`, `buscador-judicial`, `extension-expedientes`):** confirmar si autorizás agregar algún detalle técnico no confidencial o métricas reales comprobables.

5. **Realizar una única prueba real autorizada del formulario de contacto:**
   - Verificar en tu panel de [Formspree](https://formspree.io/) que el endpoint `xojpbybz` está activo y enviando a tu correo `martinhacker02@gmail.com`.
   - Cuando esté desplegado en Preview (o desde local con `npm run dev`), abrir `/es#contacto`, completar manualmente un envío real de prueba (Nombre: `Prueba Portfolio`, Email propio, Mensaje breve de verificación), presionar **Enviar** una sola vez y confirmar que llega a tu casilla y que la UI muestra `"Mensaje enviado. Te respondo a la brevedad."`.

---

## P2 — Media, marca personal y credenciales opcionales

6. **Capturas y videos opcionales para proyectos (ver inventario detallado en `CASE-STUDY-CONTENT.md`):**
   - Prioridad alta: video screencast breve (20–40s) + capturas demo anonimizadas de **DyS Importadora** (flujo carrito/descuentos) y **Chatbot inmobiliario RAG** (consulta con contexto recuperado sin datos sensibles).
   - Para activar video en cualquier caso de estudio (`/work/<slug>`), basta guardar `demo.mp4` y/o `demo.webm` + `poster.webp` (y opcionalmente `captions.es.vtt` / `captions.en.vtt`) dentro de `public/work/<slug>/`. Mientras no existan, no se muestra ningún reproductor vacío.

7. **Credenciales, logos y retrato opcionales:**
   - **Retrato:** colocar imagen optimizada en `public/about/portrait.webp` si deseás reemplazar el monograma `MH`.
   - **Logos de empleadores:** `public/employers/{garantizar,nextcommerce,ey}.webp` (solo con autorización/uso apropiado).
   - **Certificaciones / Recomendaciones reales:** una vez que tengas links verificables o textos reales de LinkedIn autorizados por su autor, cargarlos en `certifications` y `recommendations` dentro de `content/shared.ts` (hoy permanecen vacíos para no mostrar secciones vacías).

---

## P3 — Infraestructura opcional (Analytics, Ask Martin AI, Dominio, CSP)

8. **Vercel Web Analytics (opcional, páginas vistas gratis en Hobby):**
   - `@vercel/analytics` ya está instalado y `components/analytics.tsx` monta el componente oficial **solo** cuando `NEXT_PUBLIC_ANALYTICS=vercel` (carga diferida; sin la variable no se descarga nada).
   - Pasos en Vercel: Project → Analytics → Enable; Settings → Environment Variables → `NEXT_PUBLIC_ANALYTICS=vercel` (Production); redeploy (el valor se inlinea en build).
   - Eventos personalizados (`cv_download`, `project_case_click`, `catalog_filter_change`, `social_*_click`, etc.): según la documentación de Vercel requieren plan **Pro/Enterprise**. Quedan detrás de un segundo opt-in, `NEXT_PUBLIC_ANALYTICS_EVENTS=1`; **no activarlo en Hobby**. Payload: solo `locale`, `slug`, `location`, `category`. No se recopilan PII ni conversaciones.

9. **Habilitar Ask Martin AI en producción (solo tras completar checklist de `AI-PRODUCTION-PLAN.md`):**
   - Crear DB Redis en Upstash (free tier), configurar presupuesto hard-cap en proveedor LLM (`AI_API_KEY`) y setear `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` y `AI_ENABLE_PRODUCTION=1` (el rate limiting distribuido es obligatorio e imposible de omitir en producción). Probar primero en Preview con `AI_ENABLE_PREVIEW=1`.

10. **Validar CSP en Vercel Preview y medir Lighthouse real post-deploy:**
    - Revisar DevTools Console / Report-Only en el deploy de Preview para confirmar 0 bloqueos de Formspree, temas, media y scripts de Next.js antes de pasar `Content-Security-Policy-Report-Only` a `Content-Security-Policy` enforcing.
    - Correr Lighthouse Mobile/Desktop sobre la URL real de Vercel Preview/Production para confirmar el impacto real de red sobre TBT (esperado < 200 ms, Performance >= 95).

11. **Dominio propio futuro (cuando lo adquieras):**
    - Conectar el dominio en Vercel, actualizar `NEXT_PUBLIC_SITE_URL=https://tudominio.com` en variables de entorno de Vercel y revalidar `/sitemap.xml`, `/robots.txt` y etiquetas `canonical` / `hreflang` (el código ya lee `NEXT_PUBLIC_SITE_URL` dinámicamente sin requerir refactor).
