import { describe, expect, it } from "vitest";
import { retrieveChunks } from "./retrieve";

describe("retrieveChunks", () => {
  it("finds contact information", () => {
    const chunks = retrieveChunks("es", "como puedo contactarlo por email");
    expect(chunks.some((c) => c.kind === "contact" || c.id.includes("contact"))).toBe(
      true,
    );
  });

  it("finds AI projects", () => {
    const chunks = retrieveChunks("es", "proyectos de inteligencia artificial RAG");
    expect(chunks.some((c) => c.id.includes("chatbot") || c.id.includes("buscador"))).toBe(
      true,
    );
  });
});
