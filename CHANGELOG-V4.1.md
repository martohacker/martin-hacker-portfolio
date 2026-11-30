# CHANGELOG V4.1 — Release Candidate

Rama: `v4.1`. Base: `v4`.

## Correcciones

### Hero
- El diagrama SVG ya no arranca oculto (`animation-fill-mode: both` + `opacity: 0` durante el delay).
- Contenido estático visible en el primer paint; microinteracciones posteriores (glow/pulse) sin ocultar nodos.
- Se quitó `content-visibility` del diagrama en mobile.
- Prueba e2e de presencia inicial de nodos.

### Media de proyectos
- Deduplicación por huella de contenido entre flat legacy y carpeta `public/work/{slug}/`.
- Caso de estudio: una imagen principal + galería sin repetir el cover.
- Etiquetas técnicas COVER/DESKTOP/MOBILE reemplazadas por captions localizadas (o sin etiqueta).
- Tarjetas privadas: sin título duplicado en el panel editorial vacío.
- Caso sin media (p. ej. chatbot): panel compacto sin repetir título/descripción.

### Capturas públicas
- Regeneradas capturas DyS, ArcoIris y BereSoft con espera de fuentes/red.
- Pendiente de confirmación de autoría de la versión *actual* de DyS (ver OWNER-ACTIONS).

### Copy público
- Eliminados textos internos del catálogo (“solo cuando hay material escrito suficiente”).
- Lead orientado al visitante ES/EN.

### Ask Martin AI
- Launcher compacto en mobile + safe areas.
- `AI_MOCK` nunca habilita el asistente en producción (`VERCEL_ENV=production`).
- Producción con LLM requiere `AI_ENABLE_PRODUCTION=1` (rate limit in-memory no es multi-instancia).
- Detección de prompt injection / datos privados con rechazo explícito.
- Pruebas unitarias y e2e ampliadas.

## Sin cambios de alcance

- Misma identidad visual V3.1/V4.
- Mismos 9 proyectos y featured set.
- Sin deploy automático.
