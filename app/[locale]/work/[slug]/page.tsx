import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCopy } from "@/content";
import {
  caseStudyProjects,
  locales,
  projects,
  type Locale,
} from "@/content/shared";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { ProjectGallery } from "@/components/project-gallery";
import { ProjectVideo } from "@/components/project-video";
import { Tag } from "@/components/tag";
import { getCaseMedia, getProjectVideo } from "@/lib/assets";
import { getSiteUrl } from "@/lib/site";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    caseStudyProjects().map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!locales.includes(locale as Locale)) return {};
  const project = projects.find((item) => item.slug === slug && item.hasCaseStudy);
  if (!project) return {};
  const copy = getCopy(locale as Locale);
  const local = copy.projects[slug];
  return {
    metadataBase: new URL(getSiteUrl()),
    title: `${local.title} · ${copy.hero.name.replace(/\.$/, "")}`,
    description: local.summary,
    openGraph: {
      title: local.title,
      description: local.summary,
      locale: locale === "es" ? "es_AR" : "en_US",
      siteName: copy.meta.siteName,
      type: "article",
    },
    alternates: {
      canonical: `/${locale}/work/${slug}`,
      languages: {
        es: `/es/work/${slug}`,
        en: `/en/work/${slug}`,
        "x-default": `/es/work/${slug}`,
      },
    },
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const localeKey = locale as Locale;
  const project = projects.find((item) => item.slug === slug);
  if (!project?.hasCaseStudy) notFound();

  const copy = getCopy(localeKey);
  const local = copy.projects[slug];
  const { primary, gallery } = getCaseMedia(slug);
  const video = getProjectVideo(slug);
  const allCases = caseStudyProjects();
  const currentIdx = allCases.findIndex((item) => item.slug === slug);
  const prevCase = currentIdx > 0 ? allCases[currentIdx - 1] : null;
  const nextCase =
    currentIdx >= 0 && currentIdx < allCases.length - 1
      ? allCases[currentIdx + 1]
      : null;
  const related = allCases
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  const proseBlocks = [
    { title: copy.work.role, body: local.role },
    { title: copy.work.context, body: local.context },
    { title: copy.work.problem, body: local.problem },
    { title: copy.work.objective, body: local.objective },
    { title: copy.work.solution, body: local.solution },
    { title: copy.work.architecture, body: local.architecture },
  ].filter((block) => Boolean(block.body));

  const trailingBlocks = [
    { title: copy.work.challenges, body: local.challenges },
    { title: copy.work.deliverableStatus, body: local.deliverableStatus },
  ].filter((block) => Boolean(block.body));

  const captions = {
    overview: copy.work.imageOverview,
    desktop: copy.work.imageDesktop,
    mobile: copy.work.imageMobile,
  };

  return (
    <article className="py-16 sm:py-20">
      <Container>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          <Link href={`/${localeKey}/work`} className="hover:text-fg">
            {copy.work.back}
          </Link>
          {" / "}
          {local.kicker}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-medium tracking-tight sm:text-5xl">
          {local.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          {local.summary}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.status === "live" && project.href ? (
            <Button
              href={project.href}
              external
              analytics="project_live_click"
              analyticsLocation="case_study"
              analyticsLocale={localeKey}
            >
              {local.linkLabel ?? copy.work.viewSite}
            </Button>
          ) : (
            <p className="text-sm text-muted">
              {local.privateLabel ?? copy.work.privateCase}
            </p>
          )}
        </div>

        {primary ? (
          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-surface">
            <Image
              src={primary.src}
              alt=""
              fill
              priority
              sizes="(min-width: 1120px) 1120px, 100vw"
              className="object-cover object-top"
            />
          </div>
        ) : null}

        {local.attributionNote ? (
          <p className="mt-3 text-xs text-muted">{local.attributionNote}</p>
        ) : null}

        {video ? (
          <section className="mt-10">
            <h2 className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              {copy.work.videoHeading}
            </h2>
            <ProjectVideo
              video={video}
              slug={slug}
              title={local.title}
              playLabel={copy.work.videoPlay}
            />
          </section>
        ) : null}

        {gallery.length ? (
          <ProjectGallery
            items={gallery}
            title={local.title}
            openLabel={copy.work.openImage}
            closeLabel={copy.work.closeImage}
            captions={captions}
          />
        ) : null}

        {!primary && !gallery.length && !video ? (
          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-[linear-gradient(135deg,color-mix(in_oklab,var(--accent)_10%,var(--surface)),var(--surface)_55%)] px-6 py-8 sm:px-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              {local.privateLabel ?? copy.work.privateCase}
            </p>
          </div>
        ) : null}

        <div className="mt-12 grid gap-10">
          {proseBlocks.map((block) => (
            <section key={block.title}>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {block.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                {block.body}
              </p>
            </section>
          ))}

          {local.architectureSteps?.length ? (
            <section>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {local.architectureSteps.map((step, idx) => (
                  <div
                    key={step.label}
                    className="rounded-xl border border-border bg-surface p-4"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                      {String(idx + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-fg">
                      {step.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {local.features?.length ? (
            <section>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {copy.work.features}
              </h2>
              <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted">
                {local.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {local.technicalDecisions?.length ? (
            <section>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {copy.work.technicalDecisions}
              </h2>
              <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted">
                {local.technicalDecisions.map((decision) => (
                  <li key={decision}>{decision}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {trailingBlocks.map((block) => (
            <section key={block.title}>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {block.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                {block.body}
              </p>
            </section>
          ))}
        </div>

        {(prevCase || nextCase) ? (
          <nav
            aria-label={copy.work.related}
            className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8 text-sm"
          >
            <div>
              {prevCase ? (
                <Link
                  href={`/${localeKey}/work/${prevCase.slug}`}
                  className="text-muted transition-colors hover:text-accent"
                  data-analytics="project_case_click"
                  data-analytics-slug={prevCase.slug}
                >
                  ← {copy.work.previousCase}:{" "}
                  <span className="font-medium text-fg">
                    {copy.projects[prevCase.slug].title}
                  </span>
                </Link>
              ) : null}
            </div>
            <div>
              {nextCase ? (
                <Link
                  href={`/${localeKey}/work/${nextCase.slug}`}
                  className="text-muted transition-colors hover:text-accent"
                  data-analytics="project_case_click"
                  data-analytics-slug={nextCase.slug}
                >
                  {copy.work.nextCase}:{" "}
                  <span className="font-medium text-fg">
                    {copy.projects[nextCase.slug].title}
                  </span>{" "}
                  →
                </Link>
              ) : null}
            </div>
          </nav>
        ) : null}

        {related.length ? (
          <section className="mt-10 border-t border-border pt-10">
            <h2 className="text-lg font-medium">{copy.work.related}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/${localeKey}/work/${item.slug}`}
                    className="text-sm text-accent hover:underline"
                    data-analytics="project_case_click"
                    data-analytics-slug={item.slug}
                  >
                    {copy.projects[item.slug].title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        <div className="mt-12">
          <a
            href={`/${localeKey}#contacto`}
            className="inline-flex items-center justify-center rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-accent-fg"
            data-analytics="contact_cta_click"
            data-analytics-location="case_study"
            data-analytics-locale={localeKey}
          >
            {copy.work.contactCta}
          </a>
        </div>
      </Container>
    </article>
  );
}
