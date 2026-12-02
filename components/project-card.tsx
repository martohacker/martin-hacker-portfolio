import Image from "next/image";
import Link from "next/link";
import type { Locale, ProjectShared } from "@/content/shared";
import type { ProjectCopy } from "@/content/types";
import type { WorkMediaItem } from "@/lib/assets";
import { Tag } from "./tag";

export type ProjectCardLabels = {
  live: string;
  prototype: string;
  privateCase: string;
  viewCase: string;
  viewSite: string;
};

function statusLabel(
  project: ProjectShared,
  local: ProjectCopy,
  labels: ProjectCardLabels,
) {
  if (project.status === "live") return labels.live;
  if (project.status === "prototype") return labels.prototype;
  return local.privateLabel ?? labels.privateCase;
}

export function ProjectCard({
  locale,
  project,
  local,
  labels,
  lead = false,
  priority = false,
  media = [],
}: {
  locale: Locale;
  project: ProjectShared;
  local: ProjectCopy;
  labels: ProjectCardLabels;
  lead?: boolean;
  priority?: boolean;
  media?: WorkMediaItem[];
}) {
  const href = project.hasCaseStudy ? `/${locale}/work/${project.slug}` : undefined;
  const cover = media[0];

  return (
    <article
      className={`group flex flex-col overflow-hidden border border-border bg-surface transition-colors duration-150 hover:border-accent/35 ${
        lead ? "min-h-[300px]" : ""
      }`}
    >
      {cover ? (
        <div
          className={`relative overflow-hidden border-b border-border ${
            lead ? "aspect-[16/9] sm:aspect-[21/9]" : "aspect-[16/10]"
          }`}
        >
          <Image
            src={cover.src}
            alt=""
            fill
            priority={lead || priority}
            sizes={
              lead
                ? "(min-width: 1120px) 1120px, 100vw"
                : "(min-width: 768px) 50vw, 100vw"
            }
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg/50 via-transparent to-transparent" />
        </div>
      ) : (
        <div
          className={`relative overflow-hidden border-b border-border bg-[linear-gradient(135deg,color-mix(in_oklab,var(--accent)_10%,var(--surface)),var(--surface)_55%)] ${
            lead ? "min-h-[72px] sm:min-h-[80px]" : "min-h-[56px]"
          }`}
        >
          <div className="absolute inset-0 opacity-[0.28] [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--fg)_8%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--fg)_8%,transparent)_1px,transparent_1px)] [background-size:28px_28px]" />
          <div className="relative flex h-full min-h-[inherit] items-end p-4 sm:p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
              {local.kicker} · {statusLabel(project, local, labels)}
            </p>
          </div>
        </div>
      )}

      <div className={`flex flex-1 flex-col p-5 ${lead ? "sm:p-7" : "sm:p-6"}`}>
        {cover ? (
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            {local.kicker} · {statusLabel(project, local, labels)}
          </p>
        ) : null}
        <h3
          className={`font-medium tracking-tight ${cover ? "mt-3" : "mt-0"} ${
            lead ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"
          }`}
        >
          {href ? (
            <Link
              href={href}
              className="transition-colors duration-150 hover:text-accent"
              data-analytics="project_case_click"
              data-analytics-slug={project.slug}
            >
              {local.title}
            </Link>
          ) : (
            local.title
          )}
        </h3>
        <p className="mt-3 max-w-xl flex-1 text-sm leading-relaxed text-muted">
          {local.summary}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-4 text-sm">
          {href ? (
            <Link
              href={href}
              className="text-accent hover:underline"
              data-analytics="project_case_click"
              data-analytics-slug={project.slug}
            >
              {labels.viewCase}
            </Link>
          ) : null}
          {project.status === "live" && project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="text-accent hover:underline"
              data-analytics="project_live_click"
              data-analytics-slug={project.slug}
            >
              {local.linkLabel ?? labels.viewSite}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
