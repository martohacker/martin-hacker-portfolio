export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-[6.5rem] py-20 sm:py-24 ${className}`.trim()}
    >
      {children}
    </section>
  );
}
