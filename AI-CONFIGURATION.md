# AI configuration — V4.1

## Local mock (tests / demo without spend)

```bash
AI_MOCK=1 npm run dev
```

`AI_MOCK` is **ignored** when `VERCEL_ENV=production`.

## Preview / production with LLM

```bash
AI_API_KEY=sk-...
AI_BASE_URL=https://api.openai.com/v1   # optional
AI_MODEL=gpt-4o-mini                    # optional
AI_TIMEOUT_MS=20000
AI_RATE_LIMIT=20
AI_RATE_WINDOW_MS=60000
```

On **production** deployments also set:

```bash
AI_ENABLE_PRODUCTION=1
```

This flag acknowledges that rate limiting is in-memory per instance (not a distributed store). Without it, the assistant stays hidden in production even if `AI_API_KEY` is present.

## Cost note

Small corpus + `max_tokens≈400` ⇒ typically a fraction of a US cent per request on mid-tier chat models. Exact cost depends on provider and traffic.

## Alternatives

| Option | Pros | Cons |
|---|---|---|
| Local retrieve + LLM (chosen) | Simple, grounded | Needs key for NL |
| Embeddings + vector DB | Better recall | Overkill |
| Distributed rate limit (Upstash/KV) | Multi-instance | External cost — not enabled without owner approval |

Do **not** set `AI_MOCK=1` in production.
