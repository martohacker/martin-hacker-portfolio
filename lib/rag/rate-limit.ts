type Bucket = { count: number; reset: number };

const buckets = new Map<string, Bucket>();

export type RateLimitResult = {
  ok: boolean;
  remaining: number;
  retryAfterMs?: number;
  reason?: "minute" | "daily_ip" | "daily_global" | "distributed_unavailable";
  store: "memory" | "upstash";
};

function currentUtcDay() {
  return new Date().toISOString().slice(0, 10);
}

function msUntilNextUtcDay() {
  const now = new Date();
  const next = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate() + 1,
  );
  return Math.max(1000, next - now.getTime());
}

export function isDistributedRateLimitConfigured() {
  return Boolean(
    process.env.UPSTASH_REDIS_REST_URL?.trim() &&
      process.env.UPSTASH_REDIS_REST_TOKEN?.trim(),
  );
}

function positiveIntEnv(name: string, fallback: number): number {
  const raw = Number(process.env[name]);
  return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : fallback;
}

/**
 * In-memory sliding window. Effective for local development and tests only.
 */
export function rateLimit(
  key: string,
  limit = positiveIntEnv("AI_RATE_LIMIT", 20),
  windowMs = positiveIntEnv("AI_RATE_WINDOW_MS", 60_000),
) {
  const now = Date.now();
  const safeLimit = Number.isFinite(limit) && limit > 0 ? Math.floor(limit) : 20;
  const safeWindow =
    Number.isFinite(windowMs) && windowMs > 0 ? Math.floor(windowMs) : 60_000;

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

/**
 * Atomic single-roundtrip Upstash REST pipeline:
 * 1) SET key 0 PX windowMs NX (initializes TTL atomically if missing)
 * 2) INCR key
 * 3) PTTL key
 */
async function upstashIncrementWithTtl(key: string, windowMs: number) {
  const url = process.env.UPSTASH_REDIS_REST_URL!.replace(/\/$/, "");
  const token = process.env.UPSTASH_REDIS_REST_TOKEN!.trim();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);

  try {
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["SET", key, "0", "PX", String(windowMs), "NX"],
        ["INCR", key],
        ["PTTL", key],
      ]),
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`upstash_http_${res.status}`);
    const data = (await res.json()) as { result?: unknown; error?: string }[];
    if (!Array.isArray(data) || data.length < 3) {
      throw new Error("upstash_invalid_pipeline");
    }
    if (data[0]?.error || data[1]?.error || data[2]?.error) {
      throw new Error("upstash_command_error");
    }
    const count = Number(data[1]?.result);
    if (!Number.isFinite(count) || count < 1) {
      throw new Error("upstash_invalid_count");
    }
    const pttlRaw = Number(data[2]?.result);
    const retryAfterMs =
      Number.isFinite(pttlRaw) && pttlRaw > 0 ? pttlRaw : windowMs;
    return { count, retryAfterMs };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Checks per-minute rate limit, per-IP daily quota and global daily cap.
 * - Uses Upstash Redis REST when configured and FAILS CLOSED if Redis is unavailable/errors.
 * - On Vercel production without Upstash configured, FAILS CLOSED (never falls back to in-memory).
 * - Uses single-process memory only in non-production environments without Upstash.
 */
export async function checkChatRateLimit(ip: string): Promise<RateLimitResult> {
  const perMin = positiveIntEnv("AI_RATE_LIMIT", 20);
  const windowMs = positiveIntEnv("AI_RATE_WINDOW_MS", 60_000);
  const dailyIp = positiveIntEnv("AI_DAILY_LIMIT", 100);
  const dailyGlobal = positiveIntEnv("AI_GLOBAL_DAILY_LIMIT", 500);
  const day = currentUtcDay();
  const dayWindowMs = msUntilNextUtcDay();

  const isProdRuntime =
    process.env.VERCEL_ENV === "production" ||
    (process.env.VERCEL_ENV !== "preview" &&
      process.env.VERCEL_ENV !== "development" &&
      process.env.NODE_ENV === "production");
  const distributedConfigured = isDistributedRateLimitConfigured();
  if (isProdRuntime && !distributedConfigured) {
    return {
      ok: false,
      remaining: 0,
      retryAfterMs: 60_000,
      reason: "distributed_unavailable",
      store: "upstash",
    };
  }

  if (distributedConfigured) {
    try {
      const minRes = await upstashIncrementWithTtl(`chat:min:${ip}`, windowMs);
      if (minRes.count > perMin) {
        return {
          ok: false,
          remaining: 0,
          retryAfterMs: minRes.retryAfterMs,
          reason: "minute",
          store: "upstash",
        };
      }
      const ipDayRes = await upstashIncrementWithTtl(
        `chat:day:${day}:${ip}`,
        dayWindowMs,
      );
      if (ipDayRes.count > dailyIp) {
        return {
          ok: false,
          remaining: 0,
          retryAfterMs: ipDayRes.retryAfterMs,
          reason: "daily_ip",
          store: "upstash",
        };
      }
      const globalDayRes = await upstashIncrementWithTtl(
        `chat:global:${day}`,
        dayWindowMs,
      );
      if (globalDayRes.count > dailyGlobal) {
        return {
          ok: false,
          remaining: 0,
          retryAfterMs: globalDayRes.retryAfterMs,
          reason: "daily_global",
          store: "upstash",
        };
      }
      return {
        ok: true,
        remaining: Math.max(0, perMin - minRes.count),
        store: "upstash",
      };
    } catch {
      return {
        ok: false,
        remaining: 0,
        retryAfterMs: 10_000,
        reason: "distributed_unavailable",
        store: "upstash",
      };
    }
  }

  const min = rateLimit(`chat:min:${ip}`, perMin, windowMs);
  if (!min.ok) {
    return { ...min, reason: "minute", store: "memory" };
  }
  const ipDay = rateLimit(`chat:day:${day}:${ip}`, dailyIp, dayWindowMs);
  if (!ipDay.ok) {
    return { ...ipDay, reason: "daily_ip", store: "memory" };
  }
  const globalDay = rateLimit(
    `chat:global:${day}`,
    dailyGlobal,
    dayWindowMs,
  );
  if (!globalDay.ok) {
    return { ...globalDay, reason: "daily_global", store: "memory" };
  }

  return {
    ok: true,
    remaining: min.remaining,
    store: "memory",
  };
}

/** Test helper */
export function __resetRateLimitForTests() {
  buckets.clear();
}
