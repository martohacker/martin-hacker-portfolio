import { social, type Locale } from "@/content/shared";
import type { LocaleCopy } from "@/content/types";
import { BrandLink } from "./mark";
import { GitHubIcon, LinkedInIcon } from "./social-icons";
import { Container } from "./container";

export function SiteFooter({
  copy,
  locale,
}: {
  copy: LocaleCopy;
  locale: Locale;
}) {
  const name = copy.hero.name.replace(/\.$/, "");
  const items = [
    { href: `/${locale}#trabajo`, label: copy.nav.work },
    { href: `/${locale}#experiencia`, label: copy.nav.experience },
    { href: `/${locale}#servicios`, label: copy.nav.services },
    { href: `/${locale}#contacto`, label: copy.nav.contact },
  ];

  return (
    <footer className="border-t border-border py-10">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <BrandLink name={name} homeLabel={copy.footer.markLabel} locale={locale} />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
            {items.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-fg">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-2 text-sm text-muted">
            <a href={`mailto:${social.email}`} className="hover:text-fg">
              {social.email}
            </a>
            <div className="flex gap-3">
              <a
                href={social.github}
                target="_blank"
                rel="noreferrer"
                data-analytics="social_github_click"
                data-analytics-location="footer"
                data-analytics-locale={locale}
                className="inline-flex items-center gap-1.5 hover:text-fg"
              >
                <GitHubIcon /> GitHub
              </a>
              <a
                href={social.linkedin}
                target="_blank"
                rel="noreferrer"
                data-analytics="social_linkedin_click"
                data-analytics-location="footer"
                data-analytics-locale={locale}
                className="inline-flex items-center gap-1.5 hover:text-fg"
              >
                <LinkedInIcon /> LinkedIn
              </a>
            </div>
          </div>
        </div>
        <p className="mt-8 text-xs text-muted">{copy.footer.copyright}</p>
      </Container>
    </footer>
  );
}
