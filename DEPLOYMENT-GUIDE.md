# Deployment guide (Vercel) — V4.1 Release Preparation

No desplegar a producción automáticamente. Esta guía prepara **preview** desde `v4.1`.

## 1. Seguridad (antes de conectar Vercel)

1. Leer `SECURITY-NOTES.md`.
2. Rotar/revocar credenciales históricas del commit `ebd0f92` (ver checklist abajo). El riesgo **sigue abierto** hasta confirmación del propietario.
3. Confirmar que el commit a pushear no incluye `.env`, ZIPs de review ni capturas de auditoría.

## 2. Git → GitHub

```bash
git checkout v4.1
# tras el commit autorizado:
git push -u origin v4.1
```

No hacer merge a `main` ni promover Production sin autorización explícita.

## 3. Importar en Vercel (paso a paso)

1. Entrar en [vercel.com](https://vercel.com) → **Add New…** → **Project**.
2. **Import** `martohacker/martin-hacker-portfolio` (GitHub).
3. Framework Preset: **Next.js** (detección automática).
4. **Root Directory:** `.` (raíz del repo). No monorepo.
5. **Build Command:** `npm run build` (default).
6. **Output Directory:** dejar vacío (Next.js).
7. **Install Command:** `npm install` (default).
8. **Node.js Version:** **20.x** (o superior ≥20.9; el `package.json` declara `engines.node`).
9. En **Git**:
   - Production Branch: dejar `main` / la actual **sin promover** `v4.1` a Production todavía.
   - Para preview: cualquier push a `v4.1` genera Deployment Preview automáticamente.
10. **Environment Variables** (inicial — ver sección 4): solo las necesarias; **sin** variables de IA.
11. Deploy → revisar la **Preview URL** de `v4.1` (no Production).

## 4. Variables de entorno (lanzamiento inicial)

### Requeridas / recomendadas

| Variable | ¿Setear ahora? | Valor |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Cuando exista dominio definitivo | `https://tu-dominio.com` (sin slash final) |
| — | En preview sin dominio | Opcional: dejar vacío; Next usará `VERCEL_URL` |

### No configurar en preview pública ni producción inicial

| Variable | Motivo |
|---|---|
| `AI_API_KEY` | Evita consumo del proveedor |
| `AI_MOCK` | Ignorado en Vercel; no usar |
| `AI_ENABLE_PRODUCTION` | Mantener Ask Martin apagado |
| `AI_ENABLE_PREVIEW` | Mantener Ask Martin apagado |
| `AI_BASE_URL` / `AI_MODEL` / rate limits | Irrelevantes si la IA está off |

Sin esas flags, `GET/POST /api/chat` responde no disponible / **503** y **no** llama al LLM.

### Opcionales posteriores

| Variable | Notas |
|---|---|
| `NEXT_PUBLIC_ANALYTICS=vercel` | Solo si se instala `@vercel/analytics` y se aprueba |

## 5. Dominio

1. Vercel → Project → **Settings → Domains**.
2. Añadir dominio.
3. Actualizar `NEXT_PUBLIC_SITE_URL` al dominio canónico `https://…`.
4. Redeploy preview/producción según corresponda.

## 6. Checklist de validación de preview

- [ ] `/es` y `/en` cargan; tema claro/oscuro.
- [ ] Hero diagrama visible de inmediato (incl. dark).
- [ ] `/es/work`, filtros `?cat=`, casos DyS / ArcoIris / chatbot.
- [ ] Sin etiquetas COVER/DESKTOP/MOBILE.
- [ ] Contacto: validación UI; **no** enviar mensaje real sin autorización.
- [ ] Enlaces: GitHub, LinkedIn, WhatsApp, email, sitios públicos.
- [ ] Ask Martin **no** aparece; `/api/chat` → `available: false`.
- [ ] CV ausente → CTA Contacto (esperado).
- [ ] Lighthouse / SEO en preview; canonical definitivo tras dominio.

## 7. Promoción a producción (solo con autorización)

1. Completar `RELEASE-CHECKLIST.md` y rotación de secretos confirmada.
2. Merge o assign de Production Branch según proceso del equipo.
3. Instant Rollback disponible en Vercel Deployments si hace falta.

## 8. Rollback

Vercel → Deployments → menú del deployment previo estable → **Instant Rollback**.
