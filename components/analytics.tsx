"use client";

/**
 * Optional analytics. Enable with NEXT_PUBLIC_ANALYTICS=vercel
 * and install `@vercel/analytics` when deploying on Vercel.
 * Default build stays free of analytics code paths beyond this stub.
 */
export function Analytics() {
  return null;
}

export function trackEvent(name: string, payload?: Record<string, string>) {
  if (typeof window === "undefined") return;
  if (process.env.NEXT_PUBLIC_ANALYTICS !== "vercel") return;
  const w = window as Window & {
    va?: (event: string, name: string, payload?: Record<string, string>) => void;
  };
  w.va?.("event", name, payload);
}
