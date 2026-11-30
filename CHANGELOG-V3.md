# CHANGELOG V3

Rama: `v3`. Base: Portfolio V2 en Next.js 16.

## Producto

- Hero en dos columnas: identidad + diagrama SVG propio (frontend, backend, data, integrations, applied AI).
- Marca MH en nav, favicon, Open Graph y footer.
- Navbar: Proyectos, Experiencia, Servicios, Sobre mí, Contacto; skip link fuera de flujo; overlay mobile con Escape y trap de foco en el header.
- Trayectoria compacta: Garantizar SGR, NextCommerce, Ernst & Young (sin logos; no hay archivos autorizados).
- Selected work: DyS (lead), chatbot RAG, ArcoIris. El resto en “Más proyectos” y en `/[locale]/work`.
- Casos de estudio solo si hay copy extra. Sin ficha vacía pública para MainShop, Vivi Seguro, buscador judicial y extensión.
- Experiencia en línea de tiempo. Garantizar **SGR**. Freelance separado de empleo.
- Servicios renombrados hacia resultados. Stack: “Tecnologías y herramientas”, cinco grupos.
- Contacto: “¿Construimos algo juntos?”; botón primario; validación ES/EN propia; honeypot conservado.
- AssistantEntry oculto de la UI. `/api/chat` sigue en 501.
- Footer con marca, nav, email y redes.
- Skip link recortado hasta `:focus`. `BrandLink` incluye el nombre visible en el aria-label (WCAG 2.5.3).
- Campos de contacto con borde y superficie; Enviar con altura mínima 44px. Scroll-margin para que el sticky nav no tape el formulario.

## Seguridad y enlaces

- Repos GitHub 404 (BeresoApi, BeresoftSite) **no se enlazan**.
- Demo HTTP de BeresoApi **no se enlaza**.
- Vivi Seguro se etiqueta como prototipo Figma, no como app productiva.
- ArcoIris se presenta como el WordPress publicado.

## Copy

- H1: Martin Hacker. Headline y lead alineados al brief V3.
- Inglés revisado (sin el calco “Systems that think with the business data”).
- hreflang `x-default` → `/es`.

## No incluido (honesto)

- CV PDF, capturas de producto, logos de empleadores, LLM, deploy a producción, reescritura de historial git.
