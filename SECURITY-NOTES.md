# Security notes — V4.1 release preparation

No secret values are copied here.

## Historical risk (OPEN) — commit `ebd0f92`

That commit introduced portfolio docs that included **demo/login credentials** for the private BeresoApi web application (username + password style login), plus the private HTTP login host and related project notes. Values may still exist in **Git history** even though the current working-tree `beresoapi-info.md` no longer publishes passwords.

### What the owner should rotate / revoke (types only)

| Tipo | Dónde gestionarlo |
|---|---|
| Contraseña (y usuario si aplica) del login de la app BeresoApi | Panel/admin o reset en el sistema BeresoApi / entorno que autentica esa app |
| Sesiones o tokens de autenticación asociados a esa cuenta de demo | Invalidar sesiones en el mismo sistema |
| Credenciales de base de datos SQL Server **si** esa misma cuenta o secretos se reutilizaban en el backend | SQL Server / secret store del entorno BeresoApi (solo si existían y siguen vigentes) |
| Cualquier secret de CI/GitHub del repo BeresoApi ligado a ese acceso | GitHub → Settings → Secrets and variables / deploy keys |
| Acceso HTTP al host privado de login | Confirmar firewall/exposición; no usar las credenciales históricas para “probar” |

Do **not** use old credentials. Do **not** rewrite git history as part of this release. Risk stays **unresolved** until the owner confirms rotation/revocation.

## Release posture (Ask Martin)

- Initial preview/production: **no** `AI_API_KEY`, **no** `AI_MOCK`, **no** `AI_ENABLE_*`.
- On Vercel, mock is ignored; LLM requires explicit enable flags → `/api/chat` returns 503 without provider calls.

## Applied controls

- Chat validates input, rate-limits when enabled, times out LLM calls.
- Security headers in `next.config.ts`.
- `.env` / review ZIPs / `node_modules` / `.next` gitignored.
- Formspree endpoint is public-by-design (form ID); no Formspree secret in repo.

## npm audit

Document both `npm audit` and `npm audit --omit=dev` in `TEST-RESULTS.md` for each release gate.
