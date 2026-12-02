# Auditoría Profesional — Portfolio Martin Hacker (`professional-enhancement`)

Fecha: 2026-12-02  
Versión auditada: Producción `v4.1` (`https://martin-hacker-portfolio.vercel.app`) vs rama `professional-enhancement`

---

## 1. Resumen ejecutivo

El portfolio en producción (`V4.1`) cuenta con una base técnica y visual sólida: diseño editorial limpio, soporte bilingüe `ES/EN`, modo claro/oscuro, 9 proyectos estructurados (5 con caso de estudio), SEO base 100, Accessibility 100 y Best Practices 100.

La auditoría detectó oportunidades concretas de mejora en cuatro ejes sin rediseñar el sitio ni agregar proyectos:

1. **Profundidad técnica y de negocio en casos de estudio:** varios casos repetían parcialmente el resumen de las tarjetas y carecían de objetivo, decisiones técnicas, desafíos, arquitectura estructurada o navegación secuencial entre casos.
2. **Credibilidad y preparación para CV/prueba visual:** la experiencia laboral necesitaba tags de stack por rol, el CTA de descarga de CV debía quedar listo para archivos reales en español e inglés, y los proyectos carecían de soporte opcional para demostraciones en video bajo demanda.
3. **Performance mobile y TBT:** la auditoría de producción (`https://martin-hacker-portfolio.vercel.app/es`) arrojó Mobile Performance `87`–`96` con TBT de `234`–`483 ms` debido a un bundle cliente innecesario (`next-intl` runtime `46.6 KB`, `lucide-react` `16.9 KB`, hidratación temprana de `AskMartin` + `fetch("/api/chat")` al montar, y serialización duplicada de `copy` en Flight payload).
4. **Seguridad y SEO técnico:** ausencia de cabecera `Content-Security-Policy-Report-Only`, header `Access-Control-Allow-Origin: *` de la CDN de Vercel en rutas estáticas (no en `/api/chat`), metadata SEO incompleta en `/work` y `/work/[slug]` (`canonical`/`hreflang` heredaban `/es`), y necesidad de plan operativo seguro con límites distribuidos para Ask Martin AI antes de habilitarlo.

---

## 2. Evaluación desde tres perspectivas

### A. Recruiter tecnológico

| Necesita identificar | Qué encontraba en V4.1 | Qué falta / qué se mejoró |
|---|---|---|
| **Quién es Martin Hacker y rol objetivo** | Eyebrow `Full Stack Developer`, nombre y headline claros en hero. | Se mantiene; se refuerza `Person` JSON-LD (`worksFor`, `alumniOf`, `knowsAbout`). |
| **Experiencia laboral verificable y fechas** | Garantizar SGR (Jun 2024—Act.), NextCommerce (Oct 2023—Jun 2024), EY (Feb 2022—Oct 2023) + BereSoft / Inteligencia Legal. | Se agregaron tags de tecnologías confirmadas por cada puesto y soporte opcional para certificaciones/recomendaciones (oculto mientras no haya datos confirmados). |
| **CV descargable en ES e EN** | Botón condicional oculto porque no hay PDF en `public/cv/`. | Preparados borradores `CV-DRAFT-ES.md` y `CV-DRAFT-EN.md`, integración `Martin-Hacker-CV-ES.pdf` / `EN` con atributo `download` y tracking opcional. Falta aprobación y PDFs reales del propietario. |
| **Idiomas y ubicación** | Español nativo, inglés avanzado, hebreo básico; Buenos Aires, Argentina. | Claro y visible; pendiente confirmar si desea mostrar teléfono en CV público. |
| **Contacto rápido** | Formulario + email + teléfono + GitHub + LinkedIn + WhatsApp. | Endurecido el formulario (prevención de doble envío, timeout, error de red vs proveedor) y preparado un flujo de prueba real autorizada. |

### B. CTO o Engineering Manager

| Necesita evaluar | Qué encontraba en V4.1 | Qué falta / qué se mejoró |
|---|---|---|
| **Criterio técnico y arquitectura real** | Casos de estudio con 4 bloques cortos (`rol`, `contexto`, `problema`, `solución`). | Profundización por caso con **objetivo, arquitectura por etapas (`architectureSteps`), funcionalidades confirmadas, decisiones técnicas, desafíos y estado actual**, evitando repetir el texto de tarjetas. |
| **Separación de responsabilidades y calidad de ingeniería** | Stack Next.js 16 + TS + Playwright + Vitest; código ordenado. | Reducción de JavaScript cliente (eliminación de `next-intl` y `lucide-react` del cliente, lazy loading de Ask Martin), hardened `/api/chat` con límite diario y soporte Upstash Redis REST, CSP `Report-Only`. |
| **Seguridad e higiene de repositorios** | `beresoapi-info.md` limpio y HTTP/repo 404 desvinculados; riesgo histórico `ebd0f92` abierto. | Mantiene riesgo `ebd0f92` documentado hasta rotación confirmada; agrega validación de `Origin`, límite de payload, `no-store` y protección anti-injection extendida. |
| **Discrepancias técnicas a aclarar** | `beresoapi-info.md` dice `Java, Spring Boot`, mientras el commit histórico `ebd0f92` mencionaba `.NET Core, C#`; DyS Importadora muestra vidriera pública/login. | Quedan explícitamente listadas en `OWNER-ACTIONS.md` para confirmación del propietario antes de ampliar detalles. |

### C. Potencial cliente freelance

| Necesita evaluar | Qué encontraba en V4.1 | Qué falta / qué se mejoró |
|---|---|---|
| **Qué problemas resuelve** | Sección Servicios con 4 ofertas claras derivadas de entregas reales. | Mejor conexión entre Servicios, Casos de estudio (`DyS Importadora`, `Chatbot inmobiliario RAG`, `ArcoIris`, `BereSoft`) y navegación directa hacia el formulario de contacto. |
| **Evidencia visual y demos reales** | Capturas reales para DyS, ArcoIris y BereSoft; proyectos privados sin inventar capturas. | Soporte opcional para demos en video MP4/WebM con carga diferida y poster (`ProjectVideo`) sin reproductores vacíos + inventario concreto de capturas/videos sugeridos. |
| **Confianza y tono** | Tono directo, sobrio y sin exageraciones comerciales. | Preservado intacto; sin métricas inventadas ni testimonios sintéticos. |
| **Canal de consulta simple** | Formulario con validación y canales directos (email, WhatsApp). | Agregado manejo claro de errores de red vs proveedor y remoción de `content-visibility: auto` en `#contacto` para evitar saltos de scroll al navegar al ancla. |

---

## 3. Priorización de mejoras implementadas vs pendientes del propietario

- **Implementado en código en esta rama (`professional-enhancement`):**
  - Optimización cliente TBT mobile (eliminación de chunk `next-intl` cliente, `lucide-react` cliente y `AskMartin` eager).
  - Casos de estudio profundizados con información confirmada (`objective`, `architecture`, `architectureSteps`, `features`, `technicalDecisions`, `challenges`, `deliverableStatus`, `attributionNote`) y navegación anterior/siguiente.
  - Soporte opcional `ProjectVideo` bajo demanda (MP4/WebM + poster + captions VTT).
  - Credibilidad laboral (stack tags por empleo, soporte opcional oculto para certificaciones/recomendaciones, descarga de CV localizada).
  - Hardening de `/api/chat` + rate limit distribuido opcional (Upstash Redis REST) + límites diarios.
  - `Content-Security-Policy-Report-Only`, `X-Robots-Tag: noindex` en preview y `/api/*`, `generateMetadata` con `canonical` y `hreflang` en `/work` y `/work/[slug]`, JSON-LD `Person` ampliado.
  - Analytics opcionales por delegación sin scripts pagos (`NEXT_PUBLIC_ANALYTICS=vercel`).
  - Endurecimiento y cobertura E2E completa del formulario de contacto con mocks.

- **Pendiente de decisión/acción del propietario (ver `OWNER-ACTIONS.md`):**
  1. Rotación/confirmación de credenciales históricas del commit `ebd0f92`.
  2. Confirmación de datos para CV PDF y subida a `public/cv/`.
  3. Confirmación de autoría UI de `DyS Importadora` y aclaración técnica de `BeresoApi` (`Java/Spring Boot` vs `.NET Core`).
  4. Captura opcional de videos/screenshots faltantes (especialmente chatbot RAG y buscador judicial anonimizados).
  5. Revisión y prueba única autorizada de Formspree.
  6. Decisión sobre habilitación futura de Vercel Analytics y Ask Martin AI con límites Upstash.
