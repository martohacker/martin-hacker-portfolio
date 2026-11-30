"use client";

import { useMemo } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import type { ProjectShared } from "@/content/shared";
import { catalogFilters, projectMatchesFilter, type CatalogFilter } from "@/content/shared";
import type { LocaleCopy } from "@/content/types";
import type { WorkMediaItem } from "@/lib/assets";
import { ProjectCard } from "./project-card";

export type CatalogProject = ProjectShared & { media: WorkMediaItem[] };

export function WorkCatalog({
  projects,
  copy,
}: {
  projects: CatalogProject[];
  copy: LocaleCopy;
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
  }

  return (
    <div>
      <div
        className="mt-8 flex flex-wrap gap-2"
        role="tablist"
        aria-label={copy.work.filtersLabel}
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
              {copy.work.filters[id]}
            </button>
          );
        })}
      </div>

      {filtered.length ? (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              copy={copy}
              media={project.media}
            />
          ))}
        </div>
      ) : (
        <p className="mt-10 text-sm text-muted">{copy.work.filterEmpty}</p>
      )}
    </div>
  );
}
