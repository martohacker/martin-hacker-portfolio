import Link from "next/link";
import { projects, type Locale, type ProjectShared } from "@/content/shared";
import type { LocaleCopy } from "@/content/types";
import { Tag } from "./tag";

export function ProjectRow({
  locale,
  project,
  copy,
}: {
  locale: Locale;
  project: ProjectShared;
  copy: LocaleCopy;
}) {
  const local = copy.projects[project.slug];
  const isHttp =
    project.href?.startsWith("http://") && !project.href.startsWith("https://");

  return (
    <article className="group border-b border-border py-6 first:border-t">
      <p className="mb-1 text-xs uppercase tracking-wider text-muted">
        {local.kicker}
      </p>
      <h3 className="text-xl font-medium tracking-tight text-fg sm:text-2xl">
        <Link
          href={`/${locale}/work/${project.slug}`}
          className="transition-colors duration-150 group-hover:text-accent"
        >
          {local.title}
        </Link>
      </h3>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        {local.summary}
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
        <Link href={`/${locale}/work/${project.slug}`} className="text-accent">
          {copy.work.viewCase}
        </Link>
        {project.status === "live" && project.href ? (
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="text-accent"
          >
            {local.linkLabel ?? copy.work.viewSite}
            {isHttp ? ` · ${copy.work.httpNote}` : ""}
          </a>
        ) : (
          <span className="text-muted">
            {local.privateLabel ?? copy.work.privateCase}
          </span>
        )}
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="text-accent"
          >
            {copy.work.viewGithub}
          </a>
        ) : null}
      </div>
    </article>
  );
}

export function ProjectList({
  locale,
  copy,
}: {
  locale: Locale;
  copy: LocaleCopy;
}) {
  return (
    <div>
      {projects.map((project) => (
        <ProjectRow key={project.slug} locale={locale} project={project} copy={copy} />
      ))}
    </div>
  );
}
