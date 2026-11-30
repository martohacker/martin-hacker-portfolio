import { NextResponse } from "next/server";
import { locales, type Locale } from "@/content/shared";
import {
  answerChat,
  isAiConfigured,
  isAiMockEnabled,
  isProductionDeploy,
  sanitizeMessage,
} from "@/lib/rag/chat";
import { rateLimit } from "@/lib/rag/rate-limit";

export async function GET() {
  return NextResponse.json({
    available: isAiConfigured(),
    mock: isAiMockEnabled(),
    production: isProductionDeploy(),
  });
}

export async function POST(request: Request) {
  if (!isAiConfigured()) {
    return NextResponse.json(
      {
        error: "not_configured",
        message:
          "Ask Martin AI is disabled until a valid server configuration is set.",
      },
      { status: 503 },
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";
  const limited = rateLimit(`chat:${ip}`);
  if (!limited.ok) {
    return NextResponse.json(
      { error: "rate_limited", message: "Too many requests. Try again shortly." },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil((limited.retryAfterMs || 1000) / 1000)),
        },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const localeRaw =
    typeof body === "object" && body && "locale" in body
      ? String((body as { locale?: string }).locale)
      : "es";
  const locale = (locales.includes(localeRaw as Locale) ? localeRaw : "es") as Locale;
  const message = sanitizeMessage(
    typeof body === "object" && body && "message" in body
      ? (body as { message?: unknown }).message
      : null,
  );
  if (!message) {
    return NextResponse.json({ error: "invalid_message" }, { status: 400 });
  }

  try {
    const result = await answerChat(locale, message);
    return NextResponse.json(result);
  } catch (error) {
    const aborted =
      error instanceof Error &&
      (error.name === "AbortError" || /aborted/i.test(error.message));
    return NextResponse.json(
      {
        error: aborted ? "timeout" : "chat_failed",
        message: aborted
          ? "The model timed out. Try again."
          : "Could not answer right now.",
      },
      { status: aborted ? 504 : 502 },
    );
  }
}
