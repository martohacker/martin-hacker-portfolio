import Link from "next/link";
import type { Locale } from "@/content/shared";

export function Mark({
  className = "size-8",
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title ? <title>{title}</title> : null}
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M8 22V10l5 8 5-8v12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M20.5 10v12M20.5 16H25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandLink({
  name,
  homeLabel,
  locale,
}: {
  name: string;
  homeLabel: string;
  locale: Locale;
}) {
  const displayName = name.replace(/\.$/, "");
  return (
    <Link
      href={`/${locale}`}
      className="flex items-center gap-2.5 text-fg"
      aria-label={`${displayName}. ${homeLabel}`}
    >
      <Mark className="size-8 text-fg" />
      <span className="hidden text-sm font-medium tracking-wide sm:inline">
        {displayName}
      </span>
    </Link>
  );
}
