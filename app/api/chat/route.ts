import { NextResponse } from "next/server";
import { locales, type Locale } from "@/content/shared";
import {
  answerChat,
  isAiConfigured,
  isAiMockEnabled,
  isProductionDeploy,
  sanitizeHistory,
  sanitizeMessage,
} from "@/lib/rag/chat";
import {
  checkChatRateLimit,
  isDistributedRateLimitConfigured,
} from "@/lib/rag/rate-limit";

const MAX_BODY_BYTES = 8192;

const BASE_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
  Vary: "Origin",
  "X-Robots-Tag": "noindex, nofollow",
} as const;

function isSameOriginRequest(request: Request): boolean {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") return false;

  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host =
    request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!host) return true;
  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.host === host;
  } catch {
    return false;
  }
}

function getClientIp(request: Request): string {
  const raw =
    request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "local";
  return raw.replace(/[^a-zA-Z0-9.:_-]/g, "").slice(0, 64) || "local";
}

export async function GET() {
  return NextResponse.json(
    {
      available: isAiConfigured(),
      mock: isAiMockEnabled(),
      production: isProductionDeploy(),
      distributedRateLimit: isDistributedRateLimitConfigured(),
    },
    { headers: BASE_HEADERS },
  );
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { error: "forbidden_origin" },
      { status: 403, headers: BASE_HEADERS },
    );
  }

  if (!isAiConfigured()) {
    return NextResponse.json(
      {
        error: "not_configured",
        message:
          "Ask Martin AI is disabled until a valid server configuration is set.",
      },
      { status: 503, headers: BASE_HEADERS },
    );
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { error: "unsupported_media_type" },
      { status: 415, headers: BASE_HEADERS },
    );
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "payload_too_large" },
      { status: 413, headers: BASE_HEADERS },
    );
  }

  const ip = getClientIp(request);
  const limited = await checkChatRateLimit(ip);
  if (!limited.ok) {
    const unavailable = limited.reason === "distributed_unavailable";
    return NextResponse.json(
      {
        error: unavailable ? "rate_limiter_unavailable" : "rate_limited",
        reason: limited.reason,
        message: unavailable
          ? "Rate limiter is temporarily unavailable. Try again shortly."
          : "Too many requests. Try again shortly.",
      },
      {
        status: unavailable ? 503 : 429,
        headers: {
          ...BASE_HEADERS,
          "Retry-After": String(
            Math.ceil((limited.retryAfterMs || 1000) / 1000),
          ),
        },
      },
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json(
      { error: "invalid_body" },
      { status: 400, headers: BASE_HEADERS },
    );
  }

  if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "payload_too_large" },
      { status: 413, headers: BASE_HEADERS },
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      { error: "invalid_json" },
      { status: 400, headers: BASE_HEADERS },
    );
  }

  const localeRaw =
    typeof body === "object" && body && "locale" in body
      ? String((body as { locale?: string }).locale)
      : "es";
  const locale = (
    locales.includes(localeRaw as Locale) ? localeRaw : "es"
  ) as Locale;

  const message = sanitizeMessage(
    typeof body === "object" && body && "message" in body
      ? (body as { message?: unknown }).message
      : null,
  );
  if (!message) {
    return NextResponse.json(
      { error: "invalid_message" },
      { status: 400, headers: BASE_HEADERS },
    );
  }

  const history = sanitizeHistory(
    typeof body === "object" && body && "history" in body
      ? (body as { history?: unknown }).history
      : undefined,
  );

  try {
    const result = await answerChat(locale, message, history);
    return NextResponse.json(result, { headers: BASE_HEADERS });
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
      { status: aborted ? 504 : 502, headers: BASE_HEADERS },
    );
  }
}
