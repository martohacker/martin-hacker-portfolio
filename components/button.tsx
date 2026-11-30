import { Link } from "@/i18n/navigation";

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
  className?: string;
};

export function Button({
  href,
  variant = "primary",
  children,
  external,
  className = "",
}: Props) {
  const cls = `${base} ${variants[variant]} ${className}`.trim();
  if (
    external ||
    href.startsWith("#") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  ) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
