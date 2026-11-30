"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { Menu, X } from "lucide-react";
import { BrandLink } from "./mark";
import { LocaleSwitch } from "./locale-switch";
import { ThemeToggle } from "./theme-toggle";
import type { LocaleCopy } from "@/content/types";

const links = [
  { hash: "#trabajo" as const, key: "work" as const },
  { hash: "#experiencia" as const, key: "experience" as const },
  { hash: "#servicios" as const, key: "services" as const },
  { hash: "#sobre-mi" as const, key: "about" as const },
  { hash: "#contacto" as const, key: "contact" as const },
];

export function Nav({ copy }: { copy: LocaleCopy }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const locale = useLocale();
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = links.map((item) => item.hash.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5] },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = headerRef.current;
    const focusables = root?.querySelectorAll<HTMLElement>(
      "a[href], button:not([disabled])",
    );
    focusables?.[0]?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const name = copy.hero.name.replace(/\.$/, "");

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b bg-bg/85 backdrop-blur-md"
      style={{ borderColor: scrolled ? "var(--border)" : "transparent" }}
    >
      <div className="mx-auto flex h-16 w-[min(1120px,100%-2rem)] items-center justify-between gap-4">
        <BrandLink name={name} homeLabel={copy.footer.markLabel} />
        <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary">
          {links.map((item) => (
            <a
              key={item.hash}
              href={`/${locale}${item.hash}`}
              aria-current={active === item.hash ? "location" : undefined}
              className={`rounded-lg px-2.5 py-1.5 text-sm ${
                active === item.hash ? "text-fg" : "text-muted hover:text-fg"
              }`}
            >
              {copy.nav[item.key]}
            </a>
          ))}
          <LocaleSwitch label={copy.nav.localeLabel} />
          <ThemeToggle
            labelLight={copy.nav.themeLight}
            labelDark={copy.nav.themeDark}
          />
        </nav>
        <div className="flex items-center gap-1 md:hidden">
          <LocaleSwitch label={copy.nav.localeLabel} />
          <ThemeToggle
            labelLight={copy.nav.themeLight}
            labelDark={copy.nav.themeDark}
          />
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-lg"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? copy.nav.closeMenu : copy.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-border bg-bg px-[max(1rem,calc((100%-1120px)/2+1rem))] py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {links.map((item) => (
              <li key={item.hash}>
                <a
                  href={`/${locale}${item.hash}`}
                  className="block rounded-lg px-2 py-2.5 text-sm text-muted hover:text-fg"
                  onClick={() => setOpen(false)}
                >
                  {copy.nav[item.key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
