"use client";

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

export function trackPortfolioEvent(
  name: PortfolioEvent,
  payload?: Record<string, string>,
) {
  if (typeof window === "undefined") return;
  if (process.env.NEXT_PUBLIC_ANALYTICS !== "vercel") return;
  const w = window as Window & {
    va?: (event: string, name: string, payload?: Record<string, string>) => void;
  };
  w.va?.("event", name, payload);
}

/**
 * Optional analytics (privacy-preserving, disabled unless NEXT_PUBLIC_ANALYTICS=vercel).
 * Uses event delegation on `data-analytics` attributes so server-rendered links stay Server Components.
 * Note: To enable Vercel Web Analytics in production, install `@vercel/analytics` and mount its component.
 */
export function Analytics() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_ANALYTICS !== "vercel") return;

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

  return null;
}
