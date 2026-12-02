import { getCopy } from "@/content";
import {
  jobs,
  locales,
  projects,
  serviceIds,
  skillGroups,
  social,
  type Locale,
} from "@/content/shared";

export type RagChunk = {
  id: string;
  locale: Locale;
  kind: "profile" | "job" | "project" | "skill" | "service" | "contact";
  text: string;
  tags: string[];
};

export function getRagCorpus(locale?: Locale): RagChunk[] {
  const langs = locale ? [locale] : [...locales];
  const chunks: RagChunk[] = [];

  for (const loc of langs) {
    const copy = getCopy(loc);
    chunks.push({
      id: `${loc}:profile`,
      locale: loc,
      kind: "profile",
      text: [copy.hero.headline, copy.hero.lead, copy.about.p1, copy.about.p2].join(
        " ",
      ),
      tags: ["profile", "full-stack", "RAG"],
    });

    for (const job of jobs) {
      const item = copy.jobs[job.slug];
      chunks.push({
        id: `${loc}:job:${job.slug}`,
        locale: loc,
        kind: "job",
        text: `${item.company}. ${item.title}. ${item.dates}. ${item.body}`,
        tags: [job.slug, ...(item.stack ?? [])],
      });
    }

    for (const project of projects) {
      const item = copy.projects[project.slug];
      const extras = [
        item.role,
        item.context,
        item.problem,
        item.objective,
        item.solution,
        item.architecture,
        ...(item.features ?? []),
      ]
        .filter(Boolean)
        .join(" ");
      chunks.push({
        id: `${loc}:project:${project.slug}`,
        locale: loc,
        kind: "project",
        text: `${item.title}. ${item.summary}${extras ? ` ${extras}` : ""} Status: ${project.status}.`,
        tags: [...project.tags, project.category, project.status],
      });
    }

    for (const skill of skillGroups) {
      const item = copy.skills[skill];
      chunks.push({
        id: `${loc}:skill:${skill}`,
        locale: loc,
        kind: "skill",
        text: `${item.title}: ${item.items}`,
        tags: [skill],
      });
    }

    for (const service of serviceIds) {
      const item = copy.servicesList[service];
      chunks.push({
        id: `${loc}:service:${service}`,
        locale: loc,
        kind: "service",
        text: `${item.title}. ${item.body}`,
        tags: [service],
      });
    }

    chunks.push({
      id: `${loc}:contact`,
      locale: loc,
      kind: "contact",
      text:
        loc === "es"
          ? `Contacto: email ${social.email}, teléfono ${social.phone}, ubicación ${copy.contact.location}. GitHub ${social.github}. LinkedIn ${social.linkedin}. WhatsApp disponible desde el portfolio.`
          : `Contact: email ${social.email}, phone ${social.phone}, location ${copy.contact.location}. GitHub ${social.github}. LinkedIn ${social.linkedin}. WhatsApp available from the portfolio.`,
      tags: ["contact", "email", "linkedin", "github", "whatsapp"],
    });
  }

  return chunks;
}
