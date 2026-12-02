import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCopy } from "@/content";
import { locales, type Locale } from "@/content/shared";
import { getSiteUrl } from "@/lib/site";
import { isAiConfigured } from "@/lib/rag/chat";
import { Nav } from "@/components/nav";
import { SiteFooter } from "@/components/site-footer";
import { HtmlLang } from "@/components/html-lang";
import { AskMartinGate } from "@/components/ask-martin-gate";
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
  if (!locales.includes(locale as Locale)) return {};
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
  if (!locales.includes(locale as Locale)) notFound();
  const localeKey = locale as Locale;
  const copy = getCopy(localeKey);
  const aiEnabled = isAiConfigured();

  return (
    <>
      <HtmlLang locale={localeKey} />
      <a href="#contenido" className="skip-link">
        {copy.nav.skip}
      </a>
      <Nav
        locale={localeKey}
        brandName={copy.hero.name.replace(/\.$/, "")}
        homeLabel={copy.footer.markLabel}
        labels={copy.nav}
      />
      <main id="contenido" className="flex-1">
        {children}
      </main>
      <SiteFooter copy={copy} locale={localeKey} />
      <AskMartinGate
        enabled={aiEnabled}
        assistant={copy.assistant}
        locale={localeKey}
      />
      <Analytics />
    </>
  );
}
