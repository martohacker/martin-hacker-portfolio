# CHANGELOG V3.1

Rama: `v3.1`. Base: V3 aprobada. Refinamiento visual + preparación de evidencia. Sin migración ni rediseño desde cero.

## Visual

- Hero: jerarquía tipográfica (`mh-hero-name` / `mh-hero-headline`), diagrama con nodos animados (reduced-motion safe), glow sutil, menor protagonismo en mobile (`content-visibility`, max-width).
- Selected Work: cabecera editorial tipográfica o cover real; hover de borde; sin placeholders vacíos.
- Multi-imagen: descubrimiento en `public/work/{slug}/…` + galería accesible (`<dialog>`, Escape, flechas).
- Experiencia: empresa / cargo / fechas separados; logos opcionales; trayectoria solo tipográfica (sin fechas duplicadas).
- Servicios: iconos Lucide livianos, grid con hover/focus.
- Stack: iconos + filas con hover.
- Sobre mí: bloque MH o foto opcional; panel de formación.
- Contacto: cierre en panel editorial con Formspree intacto.

## Performance

- LCP identificado: texto del hero (no el SVG). Mitigaciones: `display: optional` en Sans, lead compacto en mobile, motion diferido, `content-visibility` bajo el fold.
- Lab: desktop 99 / LCP 0.8 s; mobile EN 100 / LCP 1.4 s; mobile ES 96 / LCP 2.7 s (render delay + FS lento). Detalle en el review package.

## Seguridad / deps

- Upgrade controlado a Vitest 4.x (sin `npm audit fix --force`) para salir de tinypool/@vitest/mocker vulnerables, o override documentado si el upgrade no es viable.
- Sin rewrite de historial Git. Sin deploy.

## Docs

- `PROJECT-INTAKE.md`
- `PENDING_ASSETS.md` actualizado
- `CHANGELOG-V3.1.md`
