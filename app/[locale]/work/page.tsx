import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getCopy } from "@/content";
import { locales, projects, type Locale } from "@/content/shared";
import { Container } from "@/components/container";
import { WorkCatalog } from "@/components/work-catalog";
import { getWorkMedia } from "@/lib/assets";
import { getSiteUrl } from "@/lib/site";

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
    title: copy.meta.catalogTitle,
    description: copy.meta.catalogDescription,
    openGraph: {
      title: copy.meta.catalogTitle,
      description: copy.meta.catalogDescription,
      locale: locale === "es" ? "es_AR" : "en_US",
      siteName: copy.meta.siteName,
      type: "website",
    },
    alternates: {
      canonical: `/${locale}/work`,
      languages: {
        es: "/es/work",
        en: "/en/work",
        "x-default": "/es/work",
      },
    },
  };
}

export default async function WorkIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const localeKey = locale as Locale;
  const copy = getCopy(localeKey);
  const labels = {
    live: copy.work.live,
    prototype: copy.work.prototype,
    privateCase: copy.work.privateCase,
    viewCase: copy.work.viewCase,
    viewSite: copy.work.viewSite,
    filtersLabel: copy.work.filtersLabel,
    filterEmpty: copy.work.filterEmpty,
    filters: copy.work.filters,
  };

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
          {copy.work.eyebrow}
        </p>
        <h1 className="mt-3 text-4xl font-medium tracking-tight">
          {copy.work.catalogTitle}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-muted">{copy.work.catalogLead}</p>
        <Suspense fallback={<p className="mt-8 text-sm text-muted">…</p>}>
          <WorkCatalog
            locale={localeKey}
            projects={projects.map((project) => ({
              ...project,
              media: getWorkMedia(project.slug),
            }))}
            projectCopy={copy.projects}
            labels={labels}
          />
        </Suspense>
      </Container>
    </section>
  );
}
