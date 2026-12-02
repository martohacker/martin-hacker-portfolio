"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/content/shared";
import type { LocaleCopy } from "@/content/types";
import { BrandLink } from "./mark";
import { LocaleSwitch } from "./locale-switch";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { hash: "#trabajo" as const, key: "work" as const },
  { hash: "#experiencia" as const, key: "experience" as const },
  { hash: "#servicios" as const, key: "services" as const },
  { hash: "#sobre-mi" as const, key: "about" as const },
  { hash: "#contacto" as const, key: "contact" as const },
];

export function Nav({
  locale,
  brandName,
  homeLabel,
  labels,
}: {
  locale: Locale;
  brandName: string;
  homeLabel: string;
  labels: LocaleCopy["nav"];
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const setup = () => {
      const ids = links.map((item) => item.hash.slice(1));
      observer = new IntersectionObserver(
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
    };

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(setup, { timeout: 600 });
    } else {
      timerId = setTimeout(setup, 200);
    }

    return () => {
      if (idleId !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) clearTimeout(timerId);
      observer?.disconnect();
    };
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

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b bg-bg/85 backdrop-blur-md"
      style={{ borderColor: scrolled ? "var(--border)" : "transparent" }}
    >
      <div className="mx-auto flex h-16 w-[min(1120px,100%-2rem)] items-center justify-between gap-4">
        <BrandLink name={brandName} homeLabel={homeLabel} locale={locale} />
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
              {labels[item.key]}
            </a>
          ))}
          <LocaleSwitch locale={locale} label={labels.localeLabel} />
          <ThemeToggle
            labelLight={labels.themeLight}
            labelDark={labels.themeDark}
          />
        </nav>
        <div className="flex items-center gap-1 md:hidden">
          <LocaleSwitch locale={locale} label={labels.localeLabel} />
          <ThemeToggle
            labelLight={labels.themeLight}
            labelDark={labels.themeDark}
          />
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-lg"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? labels.closeMenu : labels.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4"
                aria-hidden="true"
              >
                <path d="M4 12h16M4 6h16M4 18h16" />
              </svg>
            )}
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
                  {labels[item.key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
