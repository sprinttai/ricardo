import type { ReactNode } from "react";

export function CaseStudySection({
  index,
  heading,
  children,
}: {
  index: string;
  heading: string;
  children: ReactNode;
}) {
  return (
    <section className="py-16 md:py-24 border-b border-border">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
        <div className="md:col-span-4">
          <p className="text-[11px] font-mono tracking-[0.22em] uppercase text-muted mb-2">
            §{index}
          </p>
          <h2 className="font-serif italic text-3xl md:text-4xl tracking-tight text-foreground sticky top-28">
            {heading}.
          </h2>
        </div>
        <div className="md:col-span-8 space-y-4 text-muted leading-relaxed text-base md:text-lg">
          {children}
        </div>
      </div>
    </section>
  );
}

export function CaseStudyMetrics({
  items,
}: {
  items: { value: string; label: string; context: string }[];
}) {
  return (
    <section className="py-16 md:py-24 border-b border-border">
      <p className="text-[11px] font-mono tracking-[0.22em] uppercase text-muted mb-10">
        Impact
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
        {items.map((m, i) => (
          <div key={i} className="space-y-3">
            <p className="text-[11px] font-mono text-muted tracking-widest">
              {String(i + 1).padStart(2, "0")}
            </p>
            <p className="display-serif text-5xl md:text-6xl text-foreground">
              {m.value}
            </p>
            <p className="text-sm font-medium text-foreground">{m.label}</p>
            <p className="text-xs text-muted leading-relaxed">{m.context}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CaseStudyPillars({
  items,
  heading = "What Was Built",
  index = "04",
}: {
  items: { name: string; description: string }[];
  heading?: string;
  index?: string;
}) {
  return (
    <section className="py-16 md:py-24 border-b border-border">
      <p className="text-[11px] font-mono tracking-[0.22em] uppercase text-muted mb-2">
        §{index}
      </p>
      <h2 className="font-serif italic text-3xl md:text-4xl tracking-tight text-foreground mb-12">
        {heading}.
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {items.map((p, i) => (
          <div
            key={i}
            className="p-6 md:p-8 bg-surface rounded-xl border border-border"
          >
            <p className="text-[11px] font-mono text-muted tracking-widest mb-4">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="text-lg md:text-xl font-semibold tracking-tight text-foreground mb-3">
              {p.name}
            </h3>
            <p className="text-sm md:text-base text-muted leading-relaxed">
              {p.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
