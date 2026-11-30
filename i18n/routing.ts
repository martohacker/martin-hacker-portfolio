import { defineRouting } from "next-intl/routing";
import { locales, defaultLocale } from "@/content/shared";

export const routing = defineRouting({
  locales: [...locales],
  defaultLocale,
  localePrefix: "always",
});
