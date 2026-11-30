import { getCopy } from "@/content";
import { projects, social, type Locale } from "@/content/shared";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();

export function JsonLd({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: copy.hero.name.replace(/\.$/, ""),
        jobTitle: "Full Stack Developer",
        url: `${siteUrl}/${locale}`,
        email: social.email,
        telephone: social.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Buenos Aires",
          addressCountry: "AR",
        },
        sameAs: [social.github, social.linkedin],
        knowsAbout: [".NET", "React", "Next.js", "RAG", "Java", "Spring Boot"],
      },
      ...projects.map((project) => ({
        "@type": "CreativeWork",
        name: copy.projects[project.slug].title,
        description: copy.projects[project.slug].summary,
        url:
          project.href ??
          (project.hasCaseStudy
            ? `${siteUrl}/${locale}/work/${project.slug}`
            : `${siteUrl}/${locale}`),
        keywords: project.tags.join(", "),
        creator: {
          "@type": "Person",
          name: copy.hero.name.replace(/\.$/, ""),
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
