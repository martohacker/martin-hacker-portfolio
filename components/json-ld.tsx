import { getCopy } from "@/content";
import { projects, social, type Locale } from "@/content/shared";
import { getSiteUrl } from "@/lib/site";

export function JsonLd({ locale }: { locale: Locale }) {
  const siteUrl = getSiteUrl();
  const copy = getCopy(locale);
  const fullName = copy.hero.name.replace(/\.$/, "");
  const inLanguage = locale === "es" ? "es-AR" : "en-US";

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: fullName,
        jobTitle: "Full Stack Developer",
        description: copy.meta.description,
        url: `${siteUrl}/${locale}`,
        email: social.email,
        telephone: social.phone,
        inLanguage,
        worksFor: {
          "@type": "Organization",
          name: copy.jobs.garantizar.company,
        },
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "UADE" },
          { "@type": "EducationalOrganization", name: copy.about.ort },
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Buenos Aires",
          addressCountry: "AR",
        },
        sameAs: [social.github, social.linkedin],
        knowsAbout: [
          "Full Stack Development",
          ".NET",
          "ASP.NET",
          "React",
          "Next.js",
          "Node.js",
          "Java",
          "Spring Boot",
          "SQL Server",
          "REST API",
          "RAG",
          "Process Automation",
          "QA Automation",
        ],
      },
      ...projects.map((project) => ({
        "@type": "CreativeWork",
        name: copy.projects[project.slug].title,
        description: copy.projects[project.slug].summary,
        inLanguage,
        url:
          project.href ??
          (project.hasCaseStudy
            ? `${siteUrl}/${locale}/work/${project.slug}`
            : `${siteUrl}/${locale}`),
        keywords: project.tags.join(", "),
        creator: {
          "@id": `${siteUrl}/#person`,
          "@type": "Person",
          name: fullName,
        },
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
