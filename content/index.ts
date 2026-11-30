import { type Locale } from "./shared";
import es from "./es";
import en from "./en";
import type { LocaleCopy } from "./types";

const copies: Record<Locale, LocaleCopy> = { es, en };

export function getCopy(locale: Locale): LocaleCopy {
  return copies[locale] ?? copies.es;
}

export { es, en };
export type { LocaleCopy } from "./types";
export * from "./shared";
