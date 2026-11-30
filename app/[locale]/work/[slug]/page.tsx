import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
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
import { Tag } from "@/components/tag";
import { Link } from "@/i18n/navigation";
import { getCaseMedia } from "@/lib/assets";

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
  const project = projects.find((item) => item.slug === slug && item.hasCaseStudy);
  if (!project) return {};
  const copy = getCopy(locale as Locale);
  const local = copy.projects[slug];
  return {
    title: `${local.title} · ${copy.hero.name.replace(/\.$/, "")}`,
    description: local.summary,
    openGraph: {
      title: local.title,
      description: local.summary,
      type: "article",
    },
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = projects.find((item) => item.slug === slug);
  if (!project?.hasCaseStudy) notFound();

  const copy = getCopy(locale as Locale);
  const local = copy.projects[slug];
  const { primary, gallery } = getCaseMedia(slug);
  const related = caseStudyProjects()
    .filter((item) => item.slug !== slug)
    .slice(0, 3);
  const blocks = [
    { title: copy.work.role, body: local.role },
    { title: copy.work.context, body: local.context },
    { title: copy.work.problem, body: local.problem },
    { title: copy.work.solution, body: local.solution },
  ].filter((block) => block.body);
  const captions = {
    overview: copy.work.imageOverview,
    desktop: copy.work.imageDesktop,
    mobile: copy.work.imageMobile,
  };

  return (
    <article className="py-16 sm:py-20">
      <Container>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          <Link href="/work" className="hover:text-fg">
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
        <div className="mt-6 flex flex-wrap gap-3">
          {project.status === "live" && project.href ? (
            <Button href={project.href} external>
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

        {gallery.length ? (
          <ProjectGallery
            items={gallery}
            title={local.title}
            openLabel={copy.work.openImage}
            closeLabel={copy.work.closeImage}
            captions={captions}
          />
        ) : null}

        {!primary && !gallery.length ? (
          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-[linear-gradient(135deg,color-mix(in_oklab,var(--accent)_10%,var(--surface)),var(--surface)_55%)] px-6 py-8 sm:px-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              {local.privateLabel ?? copy.work.privateCase}
            </p>
          </div>
        ) : null}

        <div className="mt-12 grid gap-10">
          {blocks.map((block) => (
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
        {related.length ? (
          <section className="mt-16 border-t border-border pt-10">
            <h2 className="text-lg font-medium">{copy.work.related}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/work/${item.slug}`}
                    className="text-sm text-accent hover:underline"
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
            href={`/${locale}#contacto`}
            className="inline-flex items-center justify-center rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-accent-fg"
          >
            {copy.work.contactCta}
          </a>
        </div>
      </Container>
    </article>
  );
}
