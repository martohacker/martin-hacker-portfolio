import type { RagChunk } from "./corpus";
import { getRagCorpus } from "./corpus";
import type { Locale } from "@/content/shared";

function tokenize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9áéíóúñü]+/i)
    .filter((t) => t.length > 2);
}

export function retrieveChunks(
  locale: Locale,
  message: string,
  limit = 6,
): RagChunk[] {
  const query = tokenize(message);
  if (!query.length) return getRagCorpus(locale).slice(0, 3);

  const scored = getRagCorpus(locale)
    .map((chunk) => {
      const hay = tokenize(`${chunk.text} ${chunk.tags.join(" ")} ${chunk.kind}`);
      let score = 0;
      for (const q of query) {
        if (hay.includes(q)) score += 2;
        else if (hay.some((h) => h.startsWith(q) || q.startsWith(h))) score += 1;
      }
      if (chunk.kind === "profile") score += 0.2;
      return { chunk, score };
    })
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score);

  if (!scored.length) return getRagCorpus(locale).filter((c) => c.kind === "profile").slice(0, 2);
  return scored.slice(0, limit).map((row) => row.chunk);
}

export function buildContextBlock(chunks: RagChunk[]) {
  return chunks
    .map((c, i) => `[#${i + 1} ${c.id}]\n${c.text}`)
    .join("\n\n");
}
