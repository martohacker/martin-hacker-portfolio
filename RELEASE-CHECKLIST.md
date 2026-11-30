# RELEASE-CHECKLIST — Portfolio V4.1 RC

## Antes de preview

- [ ] Rama `v4.1` revisada; sin `.env` reales en el repo.
- [ ] Leer `SECURITY-NOTES.md` (riesgo histórico `ebd0f92` **no resuelto** hasta rotación confirmada).
- [ ] Confirmar que no hay secretos en `public/`.
- [ ] `npm audit` y `npm audit --omit=dev` documentados en `TEST-RESULTS.md`.

## Preview (Vercel)

- [ ] Conectar repo / branch `v4.1`.
- [ ] `NEXT_PUBLIC_SITE_URL` = URL de preview o dominio final.
- [ ] **No** setear `AI_MOCK` en preview/producción.
- [ ] Ask Martin: dejar oculto salvo `AI_API_KEY` (+ `AI_ENABLE_PRODUCTION` solo en prod tras aceptar límite in-memory).
- [ ] Probar `/es`, `/en`, `/work?cat=ai`, casos DyS/ArcoIris/chatbot.
- [ ] Formulario: validación UI; envío real solo con autorización.
- [ ] CV: si hay PDF, descarga; si no, CTA Contacto.

## Dominio / SEO

- [ ] Canonical = dominio final.
- [ ] hreflang / sitemap / robots en dominio real.
- [ ] Lighthouse SEO en producción (local suele dar 92 por canonical).
- [ ] OG preview en LinkedIn/Slack.

## Performance / a11y

- [ ] Hero diagrama visible al cargar (dark/light).
- [ ] Lighthouse orientativo: P≥98 desktop, P≥95 mobile, A/BP≥95.
- [ ] CLS cercano a 0; LCP mobile &lt; 2.5s en condiciones equivalentes.

## Go / No-go

### Bloqueantes de producción
- [ ] Rotación/revocación de credenciales históricas (`ebd0f92`) **confirmada por el propietario**.
- [ ] Preview aprobado visualmente (hero, galerías sin duplicados, contacto).

### Recomendados antes de lanzar
- [ ] Subir CV PDF ES (y EN si aplica).
- [ ] Confirmar autoría de la UI *actual* de DyS Importadora.
- [ ] Probar Formspree con un envío real controlado.
- [ ] Validar SEO en dominio final.

### Opcionales posteriores
- [ ] Habilitar Ask Martin en prod (`AI_API_KEY` + `AI_ENABLE_PRODUCTION=1`) o store de rate limit distribuido.
- [ ] Analytics (`NEXT_PUBLIC_ANALYTICS=vercel` + paquete).
- [ ] Logos empleadores / foto / capturas privadas anonimizadas.
- [ ] Firefox/WebKit e2e en CI.

## Rollback

- Mantener el despliegue actual intacto.
- En Vercel: Instant Rollback al deployment previo.
- Alternativa: redeploy de la rama/commit anterior estable.
