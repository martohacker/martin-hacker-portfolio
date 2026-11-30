"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/content/shared";

export function LocaleSwitch({ label }: { label: string }) {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const next: Locale = locale === "es" ? "en" : "es";

  return (
    <button
      type="button"
      className="rounded-lg px-2 py-1 text-xs font-medium uppercase tracking-wide text-muted hover:text-fg"
      onClick={() => router.replace(pathname, { locale: next })}
      aria-label={`${label}: ${next}`}
    >
      {next}
    </button>
  );
}
