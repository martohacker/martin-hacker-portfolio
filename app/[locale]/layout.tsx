import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { getCopy } from "@/content";
import { getSiteUrl } from "@/lib/site";
import { locales, type Locale } from "@/content/shared";
import { routing } from "@/i18n/routing";
import { Nav } from "@/components/nav";
import { SiteFooter } from "@/components/site-footer";
import { HtmlLang } from "@/components/html-lang";
import { AskMartin } from "@/components/ask-martin";
import { Analytics } from "@/components/analytics";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const copy = getCopy(locale as Locale);
  return {
    metadataBase: new URL(getSiteUrl()),
    title: copy.meta.title,
    description: copy.meta.description,
    openGraph: {
      title: copy.meta.ogTitle,
      description: copy.meta.description,
      locale: locale === "es" ? "es_AR" : "en_US",
      siteName: copy.meta.siteName,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: copy.meta.ogTitle,
      description: copy.meta.description,
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        es: "/es",
        en: "/en",
        "x-default": "/es",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const copy = getCopy(locale as Locale);

  return (
    <NextIntlClientProvider locale={locale} messages={{}}>
      <HtmlLang locale={locale} />
      <a href="#contenido" className="skip-link">
        {copy.nav.skip}
      </a>
      <Nav copy={copy} />
      <main id="contenido" className="flex-1">
        {children}
      </main>
      <SiteFooter copy={copy} locale={locale} />
      <AskMartin copy={copy} locale={locale as Locale} />
      <Analytics />
    </NextIntlClientProvider>
  );
}
