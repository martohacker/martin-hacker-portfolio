import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { getCopy } from "@/content";
import { locales, projects, type Locale } from "@/content/shared";
import { Container } from "@/components/container";
import { WorkCatalog } from "@/components/work-catalog";
import { getWorkMedia } from "@/lib/assets";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function WorkIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getCopy(locale as Locale);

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
            projects={projects.map((project) => ({
              ...project,
              media: getWorkMedia(project.slug),
            }))}
            copy={copy}
          />
        </Suspense>
      </Container>
    </section>
  );
}
