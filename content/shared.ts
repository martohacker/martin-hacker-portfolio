export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export const formspreeEndpoint = "https://formspree.io/f/xojpbybz";

export const social = {
  email: "martinhacker02@gmail.com",
  phone: "+54 11 6471-5204",
  phoneHref: "tel:+541164715204",
  whatsapp: "https://wa.me/5491164715204",
  github: "https://github.com/martohacker",
  linkedin: "https://www.linkedin.com/in/martin-hacker-b2096a208/",
  location: "Buenos Aires, Argentina",
} as const;

export type ProjectStatus = "live" | "private" | "prototype";
export type ProjectCategory =
  | "commerce"
  | "applied-ai"
  | "web"
  | "internal"
  | "automation"
  | "ux";

export type ProjectShared = {
  slug: string;
  status: ProjectStatus;
  href?: string;
  github?: string;
  tags: string[];
  category: ProjectCategory;
  featured: boolean;
  featuredLead?: boolean;
  hasCaseStudy: boolean;
  image?: string;
};

export const projects: ProjectShared[] = [
  {
    slug: "dys-importadora",
    status: "live",
    href: "https://dys-importadora.com",
    tags: ["React", "Node.js", "Express", "SQL"],
    category: "commerce",
    featured: true,
    featuredLead: true,
    hasCaseStudy: true,
  },
  {
    slug: "chatbot-inmobiliario-rag",
    status: "private",
    tags: ["RAG", "Scraping", "Chatbot", "IA"],
    category: "applied-ai",
    featured: true,
    hasCaseStudy: true,
  },
  {
    slug: "arcoiris",
    status: "live",
    href: "https://geriatricoarcoiris.com.ar/",
    tags: ["WordPress", "HTML", "CSS", "Web"],
    category: "web",
    featured: true,
    hasCaseStudy: true,
  },
  {
    slug: "buscador-judicial",
    status: "private",
    tags: ["IA", "RAG", "Búsqueda", "Conversacional"],
    category: "applied-ai",
    featured: false,
    hasCaseStudy: false,
  },
  {
    slug: "extension-expedientes",
    status: "private",
    tags: ["Extensión", "Automatización", "Filtros", "UX"],
    category: "automation",
    featured: false,
    hasCaseStudy: false,
  },
  {
    slug: "beresoapi",
    status: "private",
    tags: ["Java", "Spring Boot", "SQL Server", "REST API"],
    category: "internal",
    featured: false,
    hasCaseStudy: true,
  },
  {
    slug: "beresoft",
    status: "live",
    href: "https://beresoft.com.ar/",
    tags: ["HTML", "CSS", "JavaScript", "Responsive"],
    category: "web",
    featured: false,
    hasCaseStudy: true,
  },
  {
    slug: "mainshop",
    status: "private",
    tags: ["React", "JavaScript", "CSS"],
    category: "commerce",
    featured: false,
    hasCaseStudy: false,
  },
  {
    slug: "vivi-seguro",
    status: "prototype",
    tags: ["UX/UI", "Figma", "Prototipado"],
    category: "ux",
    featured: false,
    hasCaseStudy: false,
  },
];

export const featuredProjects = () =>
  projects.filter((project) => project.featured);

export const moreProjects = () =>
  projects.filter((project) => !project.featured);

export const caseStudyProjects = () =>
  projects.filter((project) => project.hasCaseStudy);

export type JobShared = {
  slug: string;
  current?: boolean;
};

export const jobs: JobShared[] = [
  { slug: "garantizar", current: true },
  { slug: "nextcommerce" },
  { slug: "ey" },
];

export type CertificationItem = {
  id: string;
  title: Record<Locale, string>;
  issuer: string;
  date?: string;
  credentialUrl?: string;
};

export type RecommendationItem = {
  id: string;
  author: string;
  role: Record<Locale, string>;
  quote: Record<Locale, string>;
  sourceUrl?: string;
};

/** Optional verified credentials & recommendations; kept empty until owner confirms entries. */
export const certifications: CertificationItem[] = [];
export const recommendations: RecommendationItem[] = [];

export const education = [
  { slug: "uade", years: "2022 — Actualidad" },
  { slug: "ort", years: "2017 — 2021" },
] as const;

export const skillGroups = [
  "frontend",
  "backend",
  "databases",
  "ai",
  "testing",
] as const;

export const serviceIds = [
  "custom-software",
  "systems-integration",
  "applied-ai",
  "process-automation",
] as const;

export const catalogFilters = [
  "all",
  "web",
  "enterprise",
  "ai",
  "integrations",
  "automation",
  "ux",
] as const;

export type CatalogFilter = (typeof catalogFilters)[number];

export function projectMatchesFilter(
  project: ProjectShared,
  filter: CatalogFilter,
) {
  if (filter === "all") return true;
  if (filter === "web") return project.category === "web";
  if (filter === "enterprise") return project.category === "internal";
  if (filter === "ai") return project.category === "applied-ai";
  if (filter === "integrations") {
    return project.category === "commerce" || project.slug === "beresoapi";
  }
  if (filter === "automation") return project.category === "automation";
  if (filter === "ux") return project.category === "ux";
  return true;
}
