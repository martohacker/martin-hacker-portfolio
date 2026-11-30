# AI Architecture — Ask Martin AI

## Goal

Answer recruiter/client questions using **only** confirmed portfolio content.

## Pipeline

1. Validate locale + message (max 500 chars).
2. Rate-limit by IP (in-memory; suitable for single-node / serverless warm instances).
3. Retrieve top corpus chunks (`lib/rag/retrieve.ts`) with lexical scoring.
4. Generate answer:
   - `AI_MOCK` → deterministic corpus-based mock (tests / demos).
   - `AI_API_KEY` → OpenAI-compatible chat completions with grounded system prompt.
   - Otherwise → API returns 503 and UI stays hidden.
5. Return `{ answer, sources, mode }`.

## Why no vector DB in V4

Corpus size is small (profile + jobs + 9 projects + skills + services + contact per locale). Local retrieval is enough, avoids infra cost, and keeps grounding transparent via `sources`.

## Security controls

- Keys only on server.
- No tool calling / no file access.
- Multi-pattern refusal for injection / private probes (not a single phrase filter).
- Timeout + max tokens + source id validation.
- `AI_MOCK` disabled on production deploys.
- Production UI also requires `AI_ENABLE_PRODUCTION` (in-memory rate limit caveat).
- UI hidden when not configured.

## Files

- `lib/rag/corpus.ts`
- `lib/rag/retrieve.ts`
- `lib/rag/chat.ts`
- `lib/rag/rate-limit.ts`
- `app/api/chat/route.ts`
- `components/ask-martin.tsx`
