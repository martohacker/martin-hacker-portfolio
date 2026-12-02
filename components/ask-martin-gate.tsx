"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { Locale } from "@/content/shared";
import type { LocaleCopy } from "@/content/types";

const LazyAskMartin = dynamic(
  () => import("./ask-martin").then((mod) => mod.AskMartin),
  { ssr: false },
);

/**
 * Only downloads and hydrates AskMartin when the server environment enables AI
 * (e.g., dev/tests with AI_MOCK=1 or authorized runtime), avoiding extra JS
 * and main-thread work in production when disabled.
 */
export function AskMartinGate({
  enabled,
  assistant,
  locale,
}: {
  enabled: boolean;
  assistant?: LocaleCopy["assistant"];
  locale: Locale;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!enabled || !assistant) return;
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setReady(true), { timeout: 600 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(() => setReady(true), 80);
    return () => clearTimeout(timer);
  }, [enabled, assistant]);

  if (!enabled || !assistant || !ready) return null;
  return <LazyAskMartin assistant={assistant} locale={locale} />;
}
