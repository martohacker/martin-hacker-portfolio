import { describe, expect, it } from "vitest";
import { getCopy } from "./index";
import { getRagCorpus } from "@/lib/rag/corpus";
import {
  jobs,
  locales,
  projects,
  serviceIds,
  skillGroups,
} from "./shared";

describe("content layer", () => {
  it("has matching project copy for every slug in both locales", () => {
    for (const locale of locales) {
      const copy = getCopy(locale);
      for (const project of projects) {
        const entry = copy.projects[project.slug];
        expect(entry?.title.length).toBeGreaterThan(0);
        expect(entry?.summary.length).toBeGreaterThan(0);
      }
    }
  });

  it("does not invent extra projects", () => {
    expect(projects.map((p) => p.slug)).toEqual([
      "dys-importadora",
      "chatbot-inmobiliario-rag",
      "arcoiris",
      "buscador-judicial",
      "extension-expedientes",
      "beresoapi",
      "beresoft",
      "mainshop",
      "vivi-seguro",
    ]);
  });

  it("does not expose broken public github or http demos", () => {
    for (const project of projects) {
      expect(project.github).toBeUndefined();
      if (project.href) {
        expect(project.href.startsWith("https://")).toBe(true);
      }
    }
  });

  it("keeps jobs, skills and services in sync", () => {
    for (const locale of locales) {
      const copy = getCopy(locale);
      for (const job of jobs) {
        expect(copy.jobs[job.slug]?.company).toBeTruthy();
      }
      expect(copy.jobs.garantizar.company).toContain("SGR");
      for (const skill of skillGroups) {
        expect(copy.skills[skill]?.items).toBeTruthy();
      }
      for (const service of serviceIds) {
        expect(copy.servicesList[service]?.body).toBeTruthy();
      }
    }
  });

  it("only marks case studies when extra copy exists", () => {
    for (const project of projects) {
      if (!project.hasCaseStudy) continue;
      for (const locale of locales) {
        const entry = getCopy(locale).projects[project.slug];
        expect(entry.context || entry.problem || entry.solution).toBeTruthy();
      }
    }
  });
});

describe("RAG corpus", () => {
  it("covers profile, jobs, projects, skills and services per locale", () => {
    const es = getRagCorpus("es");
    expect(es.some((c) => c.kind === "profile")).toBe(true);
    expect(es.filter((c) => c.kind === "job")).toHaveLength(jobs.length);
    expect(es.filter((c) => c.kind === "project")).toHaveLength(projects.length);
    expect(es.filter((c) => c.kind === "skill")).toHaveLength(skillGroups.length);
    expect(es.filter((c) => c.kind === "service")).toHaveLength(
      serviceIds.length,
    );
    expect(es.some((c) => c.kind === "contact")).toBe(true);
  });
});
