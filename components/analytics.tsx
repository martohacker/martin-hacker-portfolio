"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";

export type PortfolioEvent =
  | "cv_download"
  | "contact_cta_click"
  | "contact_submit_success"
  | "social_github_click"
  | "social_linkedin_click"
  | "social_whatsapp_click"
  | "project_case_click"
  | "project_live_click"
  | "project_video_play"
  | "case_study_view"
  | "catalog_filter_change"
  | "assistant_open"
  | "assistant_query";

/**
 * Vercel Web Analytics (page views, referrers, countries, devices) se activa solo con
 * NEXT_PUBLIC_ANALYTICS=vercel (valor inlineado en build).
 *
 * Los eventos personalizados requieren plan Pro/Enterprise de Vercel, por lo que son un
 * segundo opt-in: NEXT_PUBLIC_ANALYTICS_EVENTS=1 (no hacer en plan Hobby).
 */
const webAnalyticsEnabled = process.env.NEXT_PUBLIC_ANALYTICS === "vercel";
const customEventsEnabled =
  webAnalyticsEnabled && process.env.NEXT_PUBLIC_ANALYTICS_EVENTS === "1";

// Carga diferida: sin la variable activa, este chunk nunca se descarga ni se ejecuta.
const VercelAnalytics = dynamic(
  () => import("@vercel/analytics/next").then((mod) => mod.Analytics),
  { ssr: false },
);

export function trackPortfolioEvent(
  name: PortfolioEvent,
  payload?: Record<string, string>,
) {
  if (typeof window === "undefined") return;
  if (!customEventsEnabled) return;
  void import("@vercel/analytics").then((mod) => mod.track(name, payload));
}

/**
 * Analytics opcional y sin datos personales.
 * - Monta el componente oficial de Vercel solo si NEXT_PUBLIC_ANALYTICS=vercel.
 * - Delegación de eventos sobre atributos `data-analytics` (solo locale/slug/location),
 *   activa solo si los eventos personalizados están habilitados.
 */
export function Analytics() {
  useEffect(() => {
    if (!customEventsEnabled) return;

    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const el = target?.closest<HTMLElement>("[data-analytics]");
      if (!el) return;
      const name = el.dataset.analytics as PortfolioEvent | undefined;
      if (!name) return;
      const payload: Record<string, string> = {};
      if (el.dataset.analyticsLocale) payload.locale = el.dataset.analyticsLocale;
      if (el.dataset.analyticsSlug) payload.slug = el.dataset.analyticsSlug;
      if (el.dataset.analyticsLocation) {
        payload.location = el.dataset.analyticsLocation;
      }
      trackPortfolioEvent(name, Object.keys(payload).length ? payload : undefined);
    }

    document.addEventListener("click", onClick, { passive: true });
    return () => document.removeEventListener("click", onClick);
  }, []);

  return webAnalyticsEnabled ? <VercelAnalytics /> : null;
}
