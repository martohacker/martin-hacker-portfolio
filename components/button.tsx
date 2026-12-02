import Link from "next/link";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150";

const variants = {
  primary: "bg-accent text-accent-fg hover:opacity-90",
  ghost: "border border-border bg-transparent text-fg hover:bg-surface",
  text: "rounded-none px-0 py-0 text-accent underline-offset-4 hover:underline",
} as const;

type Props = {
  href: string;
  variant?: keyof typeof variants;
  children: React.ReactNode;
  external?: boolean;
  download?: string | boolean;
  className?: string;
  analytics?: string;
  analyticsLocation?: string;
  analyticsLocale?: string;
};

export function Button({
  href,
  variant = "primary",
  children,
  external,
  download,
  className = "",
  analytics,
  analyticsLocation,
  analyticsLocale,
}: Props) {
  const cls = `${base} ${variants[variant]} ${className}`.trim();
  const dataProps = {
    ...(analytics ? { "data-analytics": analytics } : {}),
    ...(analyticsLocation ? { "data-analytics-location": analyticsLocation } : {}),
    ...(analyticsLocale ? { "data-analytics-locale": analyticsLocale } : {}),
  };

  if (
    external ||
    download ||
    href.startsWith("#") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  ) {
    return (
      <a
        href={href}
        className={cls}
        {...(download ? { download } : {})}
        {...(external && !download ? { target: "_blank", rel: "noreferrer" } : {})}
        {...dataProps}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...dataProps}>
      {children}
    </Link>
  );
}
