# PROJECT-INTAKE

Ficha reutilizable para incorporar o actualizar proyectos.  
**No publicar** hasta que el propietario confirme cada campo marcado como requerido o con evidencia.

Copiá el bloque, completá y guardá en `docs/intake/{slug}.md` (o pegá en el issue). Los campos vacíos no se inventan en el content layer.

---

## Ficha

```md
### Metadatos
- Nombre:
- Slug (URL):
- Categoría: commerce | applied-ai | web | internal | automation | ux
- Estado real: live | private | prototype
- Fecha / periodo:
- Featured: sí / no
- Featured lead: sí / no
- Tiene caso de estudio público: sí / no

### Narrativa
- Contexto:
- Problema:
- Solución:
- Rol:
- Arquitectura:
- Stack (confirmado):
- Funcionalidades:
- Decisiones técnicas:
- Resultados verificables (solo con fuente):

### Evidencia visual
- Capturas desktop (ruta o enlace autorizado):
- Capturas mobile:
- Diagramas técnicos:
- Videos:
- Relación de aspecto preferida:

Convención de archivos (cuando existan):
- `public/work/{slug}.webp` — cover
- `public/work/{slug}/desktop.webp`
- `public/work/{slug}/mobile.webp`
- `public/work/{slug}/diagram.webp`

### Enlaces
- Sitio / demo (HTTPS):
- Repositorio público:
- Otros:

### Confidencialidad
- ¿Se puede nombrar al cliente?:
- ¿Se pueden mostrar pantallas sin anonimizar?:
- Restricciones NDA / PII:
- Texto permitido si es privado:

### Confirmación
- Revisado por el propietario: [ ] sí
- Fecha de aprobación:
```

## Notas

- Sin capturas reales: la UI usa composición tipográfica editorial (no placeholders grises).
- Sin HTTPS o con repo 404: no enlazar.
- Logos de empleadores: `public/employers/{garantizar|nextcommerce|ey}.webp` solo con autorización.
- Foto personal: `public/about/portrait.webp` (opcional).
- CV: `public/cv.pdf`.
