# OWNER-ACTIONS — V4.1 release preparation

## Bloqueantes de producción

1. **Rotar/revocar** credenciales históricas del commit `ebd0f92` (login BeresoApi y secretos asociados si siguen vigentes). Confirmar por escrito cuando esté hecho. Ver `SECURITY-NOTES.md`.
2. Autorizar **push** de `v4.1` y creación del proyecto Vercel / preview.
3. Autorizar promoción a **Production** solo después de validar preview.

## Recomendados antes de lanzar

4. Definir dominio final y setear `NEXT_PUBLIC_SITE_URL`.
5. Subir CV PDF real a `public/cv/` (mientras tanto el sitio usa CTA Contacto).
6. Confirmar autoría de la UI actual de DyS Importadora.
7. Un envío de prueba Formspree **con autorización**.
8. Revisar que Formspree endpoint `xojpbybz` sigue activo en la cuenta Formspree del propietario.

## Opcionales posteriores

9. Ask Martin: solo tras seguridad OK + `AI_API_KEY` y flag explícito (`AI_ENABLE_PREVIEW` / `AI_ENABLE_PRODUCTION`).
10. Analytics Vercel.
11. Logos / foto / capturas privadas anonimizadas.

Ask Martin y el CV **no** bloquean el sitio estático.
