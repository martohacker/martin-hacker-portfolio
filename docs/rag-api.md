# Contrato RAG (post-launch)

El portfolio publica un corpus tipado en `lib/rag/corpus.ts` (`getRagCorpus()`). El asistente no está conectado en producción.

## Endpoint (futuro)

`POST /api/chat`

```json
{
  "locale": "es",
  "message": "¿En qué trabajás hoy?"
}
```

Respuesta esperada:

```json
{
  "answer": "...",
  "sources": [{ "id": "es:job:garantizar", "kind": "job" }]
}
```

Hoy el handler responde **501**.

## Reglas

- Solo responder con texto del corpus.
- No inventar proyectos, métricas, capturas ni resultados.
- Los casos privados pueden excluirse del embedding.
- Citar `sources` con ids del corpus.
