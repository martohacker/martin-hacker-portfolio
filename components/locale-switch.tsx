"use client";

import { usePathname, useRouter } from "next/navigation";
import type { Locale } from "@/content/shared";

export function LocaleSwitch({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const next: Locale = locale === "es" ? "en" : "es";

  function switchLocale() {
    const base = pathname || `/${locale}`;
    const nextPath = base.replace(/^\/(es|en)(?=\/|$)/, `/${next}`) || `/${next}`;
    const search = typeof window !== "undefined" ? window.location.search : "";
    document.cookie = `NEXT_LOCALE=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
    router.replace(`${nextPath}${search}`);
  }

  return (
    <button
      type="button"
      className="rounded-lg px-2 py-1 text-xs font-medium uppercase tracking-wide text-muted hover:text-fg"
      onClick={switchLocale}
      aria-label={`${label}: ${next}`}
    >
      {next}
    </button>
  );
}
