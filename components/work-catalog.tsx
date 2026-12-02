"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  catalogFilters,
  projectMatchesFilter,
  type CatalogFilter,
  type Locale,
  type ProjectShared,
} from "@/content/shared";
import type { LocaleCopy, ProjectCopy } from "@/content/types";
import type { WorkMediaItem } from "@/lib/assets";
import { trackPortfolioEvent } from "./analytics";
import { ProjectCard, type ProjectCardLabels } from "./project-card";

export type CatalogProject = ProjectShared & { media: WorkMediaItem[] };

export type WorkCatalogLabels = ProjectCardLabels & {
  filtersLabel: string;
  filterEmpty: string;
  filters: LocaleCopy["work"]["filters"];
};

export function WorkCatalog({
  locale,
  projects,
  projectCopy,
  labels,
}: {
  locale: Locale;
  projects: CatalogProject[];
  projectCopy: Record<ProjectShared["slug"], ProjectCopy>;
  labels: WorkCatalogLabels;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const raw = searchParams.get("cat") || "all";
  const active = (
    catalogFilters.includes(raw as CatalogFilter) ? raw : "all"
  ) as CatalogFilter;

  const filtered = useMemo(
    () => projects.filter((p) => projectMatchesFilter(p, active)),
    [projects, active],
  );

  function setFilter(next: CatalogFilter) {
    const params = new URLSearchParams(searchParams.toString());
    if (next === "all") params.delete("cat");
    else params.set("cat", next);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    trackPortfolioEvent("catalog_filter_change", { category: next, locale });
  }

  return (
    <div>
      <div
        className="mt-8 flex flex-wrap gap-2"
        role="tablist"
        aria-label={labels.filtersLabel}
      >
        {catalogFilters.map((id) => {
          const selected = active === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors duration-150 ${
                selected
                  ? "border-accent bg-accent text-accent-fg"
                  : "border-border text-muted hover:border-accent/40 hover:text-fg"
              }`}
              onClick={() => setFilter(id)}
            >
              {labels.filters[id]}
            </button>
          );
        })}
      </div>

      {filtered.length ? (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {filtered.map((project, index) => (
            <ProjectCard
              key={project.slug}
              locale={locale}
              project={project}
              local={projectCopy[project.slug]}
              labels={labels}
              priority={index === 0}
              media={project.media}
            />
          ))}
        </div>
      ) : (
        <p className="mt-10 text-sm text-muted">{labels.filterEmpty}</p>
      )}
    </div>
  );
}
