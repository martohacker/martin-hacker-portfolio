import type { MetadataRoute } from "next";
import { caseStudyProjects, locales } from "@/content/shared";
import { getSiteUrl } from "@/lib/site";

const base = getSiteUrl();

export default function sitemap(): MetadataRoute.Sitemap {
  const home = locales.map((locale) => ({
    url: `${base}/${locale}`,
    lastModified: new Date(),
  }));
  const catalog = locales.map((locale) => ({
    url: `${base}/${locale}/work`,
    lastModified: new Date(),
  }));
  const work = locales.flatMap((locale) =>
    caseStudyProjects().map((project) => ({
      url: `${base}/${locale}/work/${project.slug}`,
      lastModified: new Date(),
    })),
  );
  return [...home, ...catalog, ...work];
}
