/** Two-column block for long-form pages: a sticky heading beside its content. */
export function ContentSection({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-border grid grid-cols-1 gap-6 border-t py-16 md:grid-cols-3 md:gap-16">
      <h2 className="text-foreground text-2xl font-semibold tracking-tight md:sticky md:top-28 md:self-start">
        {heading}
      </h2>
      <div className="text-muted min-w-0 space-y-5 text-lg leading-relaxed md:col-span-2">
        {children}
      </div>
    </section>
  );
}
