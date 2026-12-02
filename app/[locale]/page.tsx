import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCopy } from "@/content";
import {
  certifications,
  featuredProjects,
  formspreeEndpoint,
  jobs,
  locales,
  moreProjects,
  recommendations,
  serviceIds,
  skillGroups,
  social,
  type Locale,
} from "@/content/shared";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { Section } from "@/components/section";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { HeroDiagram } from "@/components/hero-diagram";
import { ProjectCard } from "@/components/project-card";
import { ServiceIcon, SkillIcon } from "@/components/section-icons";
import { GitHubIcon, LinkedInIcon } from "@/components/social-icons";
import { Tag } from "@/components/tag";
import {
  cvFileName,
  cvHref,
  employerLogoSrc,
  getWorkMedia,
  hasCv,
  hasPortrait,
  portraitSrc,
} from "@/lib/assets";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const localeKey = locale as Locale;
  const copy = getCopy(localeKey);
  const cvExists = hasCv(localeKey);
  const cvUrl = cvHref(localeKey);
  const cvDownloadName = cvFileName(localeKey);
  const portrait = hasPortrait() ? portraitSrc() : null;
  const featured = featuredProjects();
  const lead = featured.find((p) => p.featuredLead) ?? featured[0];
  const rest = featured.filter((p) => p.slug !== lead.slug);
  const extra = moreProjects();
  const cardLabels = {
    live: copy.work.live,
    prototype: copy.work.prototype,
    privateCase: copy.work.privateCase,
    viewCase: copy.work.viewCase,
    viewSite: copy.work.viewSite,
  };

  return (
    <>
      <JsonLd locale={localeKey} />
      <Section className="pt-14 sm:pt-16 lg:pt-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
            <div>
              <p className="mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
                {copy.hero.eyebrow}
              </p>
              <h1 className="mh-hero-name text-fg">{copy.hero.name}</h1>
              <p className="mh-hero-headline mt-5 max-w-md text-fg">
                {copy.hero.headline}
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted sm:max-w-md sm:text-[15px]">
                {copy.hero.lead}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button href="#trabajo">{copy.hero.ctaWork}</Button>
                {cvExists && cvUrl ? (
                  <Button
                    href={cvUrl}
                    variant="ghost"
                    download={cvDownloadName}
                    analytics="cv_download"
                    analyticsLocation="hero"
                    analyticsLocale={localeKey}
                  >
                    {copy.hero.cv}
                  </Button>
                ) : (
                  <Button
                    href="#contacto"
                    variant="ghost"
                    analytics="contact_cta_click"
                    analyticsLocation="hero"
                    analyticsLocale={localeKey}
                  >
                    {copy.hero.ctaContact}
                  </Button>
                )}
                <Button
                  href={social.github}
                  variant="text"
                  external
                  analytics="social_github_click"
                  analyticsLocation="hero"
                  analyticsLocale={localeKey}
                >
                  <GitHubIcon />
                  {copy.hero.github}
                </Button>
                <Button
                  href={social.linkedin}
                  variant="text"
                  external
                  analytics="social_linkedin_click"
                  analyticsLocation="hero"
                  analyticsLocale={localeKey}
                >
                  <LinkedInIcon />
                  {copy.hero.linkedin}
                </Button>
              </div>
            </div>
            <div className="lg:justify-self-end lg:w-full">
              <HeroDiagram />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10">
        <Container>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            {copy.trajectory.title}
          </p>
          <ul className="flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-start sm:gap-12">
            {jobs.map((job) => {
              const item = copy.jobs[job.slug];
              const logo = employerLogoSrc(job.slug);
              return (
                <li key={job.slug} className="flex items-start gap-3">
                  {logo ? (
                    <Image
                      src={logo}
                      alt=""
                      width={28}
                      height={28}
                      className="mt-0.5 size-7 rounded object-contain"
                    />
                  ) : null}
                  <div>
                    <p className="font-medium tracking-tight">{item.company}</p>
                    <p className="mt-1 font-mono text-[11px] text-muted">
                      {item.title}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <Section id="trabajo" className="mh-defer-paint">
        <Container>
          <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
            {copy.work.eyebrow}
          </p>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-3xl font-medium tracking-tight sm:text-[2rem]">
              {copy.work.title}
            </h2>
            <Link
              href={`/${localeKey}/work`}
              className="text-sm text-accent transition-colors hover:text-fg"
            >
              {copy.nav.catalog}
            </Link>
          </div>
          <div className="grid gap-5">
            <ProjectCard
              locale={localeKey}
              project={lead}
              local={copy.projects[lead.slug]}
              labels={cardLabels}
              lead
              media={getWorkMedia(lead.slug)}
            />
            <div className="grid gap-5 md:grid-cols-2">
              {rest.map((project) => (
                <ProjectCard
                  key={project.slug}
                  locale={localeKey}
                  project={project}
                  local={copy.projects[project.slug]}
                  labels={cardLabels}
                  media={getWorkMedia(project.slug)}
                />
              ))}
            </div>
          </div>
          <div className="mt-16">
            <h3 className="text-xl font-medium tracking-tight">
              {copy.work.moreTitle}
            </h3>
            <p className="mt-2 max-w-2xl text-sm text-muted">{copy.work.moreLead}</p>
            <ul className="mt-6 divide-y divide-border border-y border-border">
              {extra.map((project) => {
                const local = copy.projects[project.slug];
                return (
                  <li
                    key={project.slug}
                    className="flex flex-col gap-2 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                  >
                    <div>
                      <p className="font-medium tracking-tight">{local.title}</p>
                      <p className="mt-1 max-w-xl text-sm text-muted">
                        {local.summary}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-3 text-sm">
                      {project.hasCaseStudy ? (
                        <Link
                          href={`/${localeKey}/work/${project.slug}`}
                          className="text-accent hover:underline"
                          data-analytics="project_case_click"
                          data-analytics-slug={project.slug}
                        >
                          {copy.work.viewCase}
                        </Link>
                      ) : null}
                      {project.href ? (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-accent hover:underline"
                          data-analytics="project_live_click"
                          data-analytics-slug={project.slug}
                        >
                          {copy.work.viewSite}
                        </a>
                      ) : (
                        <span className="text-muted">
                          {local.privateLabel ?? copy.work.privateProject}
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Container>
      </Section>

      <Section id="experiencia" className="mh-defer-paint bg-surface/40">
        <Container>
          <h2 className="mb-10 text-3xl font-medium tracking-tight sm:text-[2rem]">
            {copy.experience.title}
          </h2>
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            {copy.experience.employment}
          </p>
          <ol className="relative space-y-0 border-l border-border">
            {jobs.map((job) => {
              const item = copy.jobs[job.slug];
              const logo = employerLogoSrc(job.slug);
              return (
                <li key={job.slug} className="relative pb-10 pl-7 last:pb-0">
                  <span
                    className={`absolute top-1.5 -left-[5px] size-2.5 rounded-full ring-4 ring-bg ${
                      job.current ? "bg-accent" : "bg-border"
                    }`}
                  />
                  <div className="flex flex-wrap items-start gap-3">
                    {logo ? (
                      <Image
                        src={logo}
                        alt=""
                        width={36}
                        height={36}
                        className="size-9 rounded-md border border-border bg-surface object-contain p-1"
                      />
                    ) : null}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="text-lg font-medium tracking-tight">
                          {item.company}
                        </h3>
                        <p className="font-mono text-[11px] text-muted">
                          {item.dates}
                        </p>
                      </div>
                      <p className="mt-1 text-sm text-accent">{item.title}</p>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                        {item.body}
                      </p>
                      {item.stack?.length ? (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.stack.map((tech) => (
                            <Tag key={tech}>{tech}</Tag>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="mt-12 border-t border-border pt-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              {copy.experience.independent}
            </p>
            <h3 className="mt-2 text-lg font-medium tracking-tight">
              {copy.experience.freelanceTitle}
            </h3>
            <p className="mt-1 text-sm text-muted">
              {copy.experience.freelanceSubtitle}
            </p>
            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              {(["beresoft", "legal"] as const).map((key) => (
                <div
                  key={key}
                  className="border-l-2 border-accent/40 pl-4"
                >
                  <h4 className="font-medium tracking-tight">
                    {copy.freelance[key].title}
                  </h4>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-muted">
                    {copy.freelance[key].items.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {certifications.length > 0 ? (
            <div className="mt-12 border-t border-border pt-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {copy.experience.certificationsTitle}
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {certifications.map((cert) => (
                  <li
                    key={cert.id}
                    className="rounded-xl border border-border bg-bg p-4 text-sm"
                  >
                    <p className="font-medium text-fg">{cert.title[localeKey]}</p>
                    <p className="mt-1 text-xs text-muted">
                      {cert.issuer}
                      {cert.date ? ` · ${cert.date}` : ""}
                    </p>
                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-block text-xs text-accent hover:underline"
                      >
                        {copy.work.viewSite}
                      </a>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {recommendations.length > 0 ? (
            <div className="mt-12 border-t border-border pt-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {copy.experience.recommendationsTitle}
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {recommendations.map((rec) => (
                  <blockquote
                    key={rec.id}
                    className="rounded-xl border border-border bg-bg p-5 text-sm"
                  >
                    <p className="leading-relaxed text-muted">
                      “{rec.quote[localeKey]}”
                    </p>
                    <footer className="mt-3 text-xs text-fg">
                      <span className="font-medium">{rec.author}</span>
                      <span className="text-muted"> · {rec.role[localeKey]}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          ) : null}
        </Container>
      </Section>

      <Section id="servicios" className="mh-defer-paint">
        <Container>
          <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
            {copy.services.eyebrow}
          </p>
          <h2 className="mb-3 text-3xl font-medium tracking-tight sm:text-[2rem]">
            {copy.services.title}
          </h2>
          <p className="mb-8 max-w-2xl text-sm text-muted">{copy.services.intro}</p>
          <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
            {serviceIds.map((id) => (
              <article
                key={id}
                className="bg-bg p-6 transition-colors duration-150 hover:bg-surface focus-within:bg-surface"
              >
                <div className="mb-4 inline-flex size-10 items-center justify-center rounded-lg border border-border text-accent">
                  <ServiceIcon id={id} />
                </div>
                <h3 className="font-medium tracking-tight">
                  {copy.servicesList[id].title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {copy.servicesList[id].body}
                </p>
                <a
                  href="#contacto"
                  className="mt-5 inline-block text-sm text-accent transition-colors hover:text-fg"
                  data-analytics="contact_cta_click"
                  data-analytics-location="services"
                  data-analytics-locale={localeKey}
                >
                  {copy.services.cta}
                </a>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="skills" className="mh-defer-paint">
        <Container>
          <h2 className="mb-8 text-3xl font-medium tracking-tight sm:text-[2rem]">
            {copy.stack.title}
          </h2>
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((id) => (
              <div
                key={id}
                className="rounded-xl border border-transparent px-4 py-4 transition-colors duration-150 hover:border-border hover:bg-surface focus-within:border-border"
              >
                <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  <SkillIcon id={id} className="size-3.5 text-accent" />
                  {copy.skills[id].title}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-fg">
                  {copy.skills[id].items}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section id="sobre-mi" className="mh-defer-paint">
        <Container>
          <div className="grid gap-12 md:grid-cols-[1.15fr_0.85fr] md:items-start">
            <div>
              {portrait ? (
                <div className="mb-8 overflow-hidden rounded-2xl border border-border sm:max-w-xs">
                  <Image
                    src={portrait}
                    alt={copy.hero.name.replace(/\.$/, "")}
                    width={480}
                    height={600}
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
              ) : (
                <div className="mb-8 flex max-w-xs items-end gap-4 rounded-2xl border border-border bg-surface px-5 py-6">
                  <span className="font-mono text-4xl font-medium tracking-tight text-accent">
                    MH
                  </span>
                  <span className="pb-1 text-sm text-muted">
                    {copy.hero.eyebrow}
                  </span>
                </div>
              )}
              <h2 className="mb-4 text-3xl font-medium tracking-tight sm:text-[2rem]">
                {copy.about.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
                {copy.about.p1}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                {copy.about.p2}
              </p>
              <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {copy.about.approach}
              </p>
              <p className="mt-2 text-sm text-muted">{copy.about.soft}</p>
              {cvExists && cvUrl ? (
                <p className="mt-6">
                  <Button
                    href={cvUrl}
                    variant="ghost"
                    download={cvDownloadName}
                    analytics="cv_download"
                    analyticsLocation="about"
                    analyticsLocale={localeKey}
                  >
                    {copy.hero.cv}
                  </Button>
                </p>
              ) : null}
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-7">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {copy.about.education}
              </h3>
              <p className="mt-4 text-sm">
                <strong className="font-medium">{copy.about.uade}</strong>
                <br />
                <span className="text-muted">{copy.about.uadeDetail}</span>
              </p>
              <p className="mt-4 text-sm">
                <strong className="font-medium">{copy.about.ort}</strong>
                <br />
                <span className="text-muted">{copy.about.ortDetail}</span>
              </p>
              <h3 className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {copy.about.languages}
              </h3>
              <p className="mt-2 text-sm text-muted">{copy.about.languagesValue}</p>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="contacto" className="pb-24">
        <Container>
          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="grid gap-0 md:grid-cols-[1.05fr_0.95fr]">
              <div className="border-b border-border p-7 sm:p-10 md:border-r md:border-b-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                  {copy.nav.contact}
                </p>
                <h2 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">
                  {copy.contact.title}
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                  {copy.contact.lead}
                </p>
                <ul className="mt-8 space-y-2.5 text-sm text-muted">
                  <li>
                    <a
                      href={`mailto:${social.email}`}
                      className="transition-colors hover:text-fg"
                    >
                      {social.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={social.phoneHref}
                      className="transition-colors hover:text-fg"
                    >
                      {social.phone}
                    </a>
                  </li>
                  <li>{copy.contact.location}</li>
                </ul>
                <div className="mt-5 flex flex-wrap gap-4 text-sm">
                  <a
                    href={social.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent hover:underline"
                    data-analytics="social_github_click"
                    data-analytics-location="contact"
                    data-analytics-locale={localeKey}
                  >
                    GitHub
                  </a>
                  <a
                    href={social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent hover:underline"
                    data-analytics="social_linkedin_click"
                    data-analytics-location="contact"
                    data-analytics-locale={localeKey}
                  >
                    LinkedIn
                  </a>
                  <a
                    href={social.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent hover:underline"
                    data-analytics="social_whatsapp_click"
                    data-analytics-location="contact"
                    data-analytics-locale={localeKey}
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
              <div className="bg-bg/40 p-7 sm:p-10">
                <ContactForm
                  contact={copy.contact}
                  locale={localeKey}
                  endpoint={formspreeEndpoint}
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
