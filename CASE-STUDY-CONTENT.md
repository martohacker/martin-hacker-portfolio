# Casos de Estudio Profesionales e Inventario Media

Todos los contenidos incorporados en `content/es.ts` y `content/en.ts` provienen exclusivamente de información confirmada en el repositorio, documentación histórica del portfolio y sitios públicos vigentes. No se inventaron métricas, fechas ni arquitecturas no verificadas.

---

## 1. Casos de estudio profundizados

### 1.1 DyS Importadora (`dys-importadora`) — Caso protagonista
- **Estado:** En producción ([dys-importadora.com](https://dys-importadora.com)).
- **Rol:** Desarrollo full stack de la tienda/catálogo web y la capa de integración de pedidos.
- **Contexto:** Plataforma comercial B2B en producción para una importadora mayorista.
- **Problema:** Un e-commerce estándar con carrito genérico no cubría condiciones comerciales diferenciadas ni el traspaso ordenado de pedidos al sistema administrativo interno.
- **Objetivo:** Ofrecer una vidriera y plataforma de compra alineada a la operación mayorista, respetando descuentos por cliente e integrando los pedidos con el ERP.
- **Solución implementada:** Aplicación web desarrollada con React en frontend y una API en Node.js y Express respaldada por SQL para gestionar catálogo, reglas comerciales por cuenta de cliente y sincronización de pedidos.
- **Arquitectura confirmada:**
  1. **Catálogo React:** Exploración de artículos, rubros y carrito por cuenta.
  2. **API Node / Express:** Reglas comerciales, aplicación automática de descuentos y endpoints de catálogo y pedidos.
  3. **SQL y sync ERP:** Persistencia de pedidos y sincronización operativa.
- **Funcionalidades confirmadas:** catálogo navegable, carrito asociado a cada cliente registrado, aplicación automática de descuentos según reglas comerciales, sincronización de pedidos hacia el ERP.
- **Decisiones técnicas y desafíos:** lógica comercial a medida en lugar de checkout genérico; acceso público al catálogo dejando precios/pedidos detrás de login de cliente; alinear reglas de descuento por cliente con la estructura de pedido esperada por el ERP.
- **Nota de atribución en página:** se aclara explícitamente que las capturas públicas reflejan la vista de catálogo para visitantes y que precios/armado de pedido requieren cuenta de cliente.

### 1.2 Chatbot inmobiliario con RAG (`chatbot-inmobiliario-rag`) — Caso protagonista
- **Estado:** Caso privado bajo confidencialidad (Inteligencia Legal).
- **Rol:** Diseño e implementación del asistente conversacional y del pipeline de extracción y recuperación.
- **Problema:** Los asistentes genéricos no conocen el inventario real ni las condiciones publicadas por la inmobiliaria.
- **Objetivo:** Permitir consultas en lenguaje natural sobre propiedades e información vigente del cliente, respondiendo exclusivamente desde su contenido publicado.
- **Solución implementada:** Pipeline de scraping sobre el sitio del cliente para conformar la base de conocimiento, combinado con recuperación contextual (RAG) previa a cada respuesta.
- **Arquitectura confirmada:**
  1. **Scraping del sitio:** Extracción del contenido publicado en el sitio del cliente.
  2. **Base de conocimiento:** Contenido estructurado disponible para recuperación.
  3. **Recuperación (RAG):** Selección de contexto relevante por consulta.
  4. **Respuesta acotada:** Asistente conversacional limitado al contenido del sitio.
- **Desafíos:** Estructurar contenido heterogéneo extraído de la web para recuperar contexto preciso ante consultas abiertas.

### 1.3 Geriátrico ArcoIris (`arcoiris`) — Caso protagonista
- **Estado:** En producción ([geriatricoarcoiris.com.ar](https://geriatricoarcoiris.com.ar/)).
- **Rol:** Renovación completa del sitio web corporativo en producción.
- **Problema y objetivo:** El sitio debía presentar con claridad los servicios institucionales y facilitar el contacto directo para las familias.
- **Solución implementada:** Renovación del sitio sobre WordPress con ajustes en HTML y CSS para estructurar servicios institucionales y vías de contacto.
- **Decisión técnica:** Sostener sobre WordPress para facilitar la autogestión institucional en producción sin mostrar desarrollos internos no publicados.

### 1.4 BeresoApi (`beresoapi`)
- **Estado:** Sistema interno privado (sin demo ni repo público enlazados por higiene de seguridad; HTTP en puerto 8083 y repo anterior 404 omitidos intencionalmente).
- **Rol:** Desarrollo de la API REST y aplicación web de gestión interna.
- **Solución implementada:** Arquitectura backend con Java y Spring Boot sobre SQL Server, exponiendo endpoints REST para autenticación, gestión de usuarios y módulos administrativos.
- **Arquitectura confirmada:** App Web (interfaz administrativa y acceso de usuarios) → REST API (autenticación, usuarios y módulos administrativos) → SQL Server.

### 1.5 BereSoft (`beresoft`)
- **Estado:** En producción ([beresoft.com.ar](https://beresoft.com.ar/)).
- **Rol:** Diseño y desarrollo front-end del sitio corporativo.
- **Solución implementada:** Sitio responsive liviano en HTML, CSS y JavaScript estructurado en Inicio, Servicios, Nosotros y Contacto, orientado a captación de consultas empresariales.

### 1.6 Proyectos en listado "Más proyectos" (conservar alcance confirmado)
- `buscador-judicial` (IA aplicada · privado)
- `extension-expedientes` (Automatización · privado)
- `mainshop` (Comercio · privado)
- `vivi-seguro` (Prototipo UX/UI en Figma — no en producción)

---

## 2. Inventario recomendado de capturas y videos (pendiente del propietario)

> El código ya soporta videos opcionales (`public/work/<slug>/demo.webm` o `demo.mp4`, `poster.webp` y subtítulos `captions.{es,en}.vtt`) y galerías WebP sin mostrar reproductores vacíos ni contenido simulado.

| Proyecto | Evidencia actual | Capturas recomendadas | Video demo recomendado (opcional) | Prioridad |
|---|---|---|---|---|
| **DyS Importadora** | `cover.webp`, `desktop.webp`, `mobile.webp` (vista pública) | Captura autenticada con datos demo/anonimizados del carrito con descuento por cliente (si se autoriza). | Screencast 25–40s (`demo.mp4`/`webm`): navegar catálogo → seleccionar artículos → vista carrito con regla comercial (sin datos sensibles reales). | Alta |
| **Chatbot inmobiliario RAG** | Ninguna (privado) | 1–2 capturas anonimizadas de conversación real o entorno staging sin marca/URL del cliente. | Screencast 20–35s: pregunta sobre propiedad → respuesta fundamentada con contexto recuperado (datos anonimizados). | Alta |
| **Geriátrico ArcoIris** | `cover.webp`, `desktop.webp`, `mobile.webp` | Opcional: captura adicional de servicios o sección de contacto en móvil. | Opcional: recorrido corto 15–20s de navegación desktop/mobile y acceso a contacto. | Media |
| **Buscador judicial** | Ninguna | Captura anonimizada de interfaz de consulta legal por chat. | Screencast 20–30s con expedientes ficticios/anonimizados. | Media |
| **Extensión expedientes** | Ninguna | Captura del popup de la extensión mostrando filtros y favoritos (sin datos de expedientes reales). | Screencast 15–25s filtrando y marcando favoritos. | Media |
| **BeresoApi** | Ninguna | Captura de pantalla de panel administrativo con datos de prueba (sin URL ni credenciales). | Opcional: flujo corto login → módulo administrativo (ambiente local/demo). | Baja |
| **BereSoft** | `cover.webp`, `desktop.webp`, `mobile.webp` | Suficiente para la entrega actual. | Opcional: scroll rápido desktop/mobile. | Baja |
| **MainShop** | Ninguna | Captura de catálogo/carrito si existe build o repo recuperable. | Opcional si existe demo funcional. | Baja |
| **Vivi Seguro** | Ninguna | Exportación limpia de 2–3 pantallas clave desde Figma (`cover.webp`, `desktop.webp` / `mobile.webp`) aclarando que es prototipo. | No requerido. | Media |

---

## 3. Preguntas concretas para confirmar con el propietario

1. **DyS Importadora:** ¿La interfaz pública actual en `dys-importadora.com` corresponde íntegramente a tu entrega (React + Node/Express + SQL) o hubo cambios posteriores de terceros? ¿Podés aportar capturas o un video breve de una sesión demo (sin datos reales de clientes)?
2. **BeresoApi:** En el commit histórico `ebd0f92` figuraba `.NET Core, C#`, mientras que `beresoapi-info.md` y la versión actual indican `Java, Spring Boot, SQL Server, REST API`. ¿Confirmás que el stack real de BeresoApi es Java + Spring Boot + SQL Server?
3. **Chatbot inmobiliario / Buscador judicial / Extensión expedientes:** ¿Qué nivel de detalle técnico adicional (motor LLM, base vectorial o tipo de almacenamiento, navegador de la extensión) está autorizado publicar sin violar acuerdos de confidencialidad? ¿Tenés capturas o videos anonimizados?
4. **MainShop y Vivi Seguro:** ¿Disponés de stack más específico de backend/medios de pago para MainShop o exports de Figma para Vivi Seguro si querés ampliar alguno de estos ítems?
5. **Resultados verificables:** ¿Existen resultados cualitativos o métricas reales medibles y autorizadas por cliente (por ejemplo tiempos operativos reducidos o volumen de catálogo) que desees incluir, o preferís mantener descripciones exclusivamente funcionales?
