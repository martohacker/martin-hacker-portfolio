type Bucket = { count: number; reset: number };

const buckets = new Map<string, Bucket>();

/**
 * In-memory sliding window. Effective for a single warm instance only.
 * On multi-instance serverless, counts are not shared — production UI stays
 * gated unless AI_ENABLE_PRODUCTION acknowledges this limitation (see chat.ts).
 */
export function rateLimit(
  key: string,
  limit = Number(process.env.AI_RATE_LIMIT || 20),
  windowMs = Number(process.env.AI_RATE_WINDOW_MS || 60_000),
) {
  const now = Date.now();
  const safeLimit = Number.isFinite(limit) && limit > 0 ? Math.floor(limit) : 20;
  const safeWindow =
    Number.isFinite(windowMs) && windowMs > 0 ? Math.floor(windowMs) : 60_000;

  // Opportunistic cleanup to avoid unbounded growth in long-lived processes.
  if (buckets.size > 5000) {
    for (const [k, v] of buckets) {
      if (v.reset < now) buckets.delete(k);
    }
  }

  const current = buckets.get(key);
  if (!current || current.reset < now) {
    buckets.set(key, { count: 1, reset: now + safeWindow });
    return { ok: true, remaining: safeLimit - 1 };
  }
  if (current.count >= safeLimit) {
    return { ok: false, remaining: 0, retryAfterMs: current.reset - now };
  }
  current.count += 1;
  return { ok: true, remaining: safeLimit - current.count };
}

/** Test helper */
export function __resetRateLimitForTests() {
  buckets.clear();
}
