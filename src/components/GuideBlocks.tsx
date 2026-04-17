import type { ReactNode } from "react";

export function GuideSection({
  id,
  index,
  eyebrow,
  heading,
  children,
}: {
  id: string;
  index: string;
  eyebrow?: string;
  heading: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-border py-12 md:py-16 first:border-0 first:pt-0"
    >
      <div className="flex items-center gap-3 mb-6">
        <span className="text-[11px] font-mono text-muted tracking-[0.22em] uppercase">
          §{index}
        </span>
        {eyebrow && (
          <>
            <span aria-hidden className="h-px w-8 bg-hairline" />
            <span className="text-[11px] font-mono text-muted tracking-widest uppercase">
              {eyebrow}
            </span>
          </>
        )}
      </div>
      <h2 className="font-serif text-3xl md:text-4xl tracking-tight text-foreground mb-6 md:mb-8">
        {heading}
      </h2>
      <div className="prose-guide space-y-5 text-muted text-[17px] leading-[1.75] md:text-lg md:leading-[1.75]">
        {children}
      </div>
    </section>
  );
}

export function GuidePullQuote({
  children,
  attribution,
}: {
  children: ReactNode;
  attribution?: string;
}) {
  return (
    <figure className="my-10 md:my-14 py-8 md:py-10 border-y border-border">
      <blockquote className="font-serif text-2xl md:text-4xl italic leading-[1.2] tracking-tight text-foreground">
        <span className="text-hairline" aria-hidden>“</span>
        {children}
        <span className="text-hairline" aria-hidden>”</span>
      </blockquote>
      {attribution && (
        <figcaption className="mt-5 flex items-center gap-3 text-xs font-mono text-muted tracking-wide">
          <span className="h-px w-8 bg-foreground inline-block" />
          {attribution}
        </figcaption>
      )}
    </figure>
  );
}

export function GuideCallout({
  kind = "key",
  title,
  children,
}: {
  kind?: "key" | "watch" | "tip";
  title: string;
  children: ReactNode;
}) {
  const label =
    kind === "key" ? "Key point" : kind === "watch" ? "Watch out" : "Tip";
  return (
    <aside
      className="not-prose my-8 p-5 md:p-6 rounded-xl border border-border bg-surface"
      role="note"
      aria-label={label}
    >
      <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">
        {label}
      </p>
      <p className="text-base font-semibold text-foreground mb-2 font-serif">
        {title}
      </p>
      <div className="text-sm md:text-base text-muted leading-relaxed space-y-3">
        {children}
      </div>
    </aside>
  );
}

export function GuideList({
  items,
}: {
  items: { term: string; desc: string }[];
}) {
  return (
    <ul className="not-prose my-6 space-y-5 md:space-y-6">
      {items.map((item, i) => (
        <li
          key={i}
          className="grid grid-cols-[auto_1fr] gap-4 md:gap-6 items-start"
        >
          <span className="text-[11px] font-mono text-muted tracking-widest pt-1.5">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <p className="text-base md:text-lg font-semibold text-foreground mb-1 leading-snug">
              {item.term}
            </p>
            <p className="text-sm md:text-base text-muted leading-relaxed">
              {item.desc}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function GuideComparison({
  left,
  right,
  rows,
}: {
  left: string;
  right: string;
  rows: { label: string; left: string; right: string }[];
}) {
  return (
    <div className="not-prose my-8 overflow-hidden rounded-xl border border-border bg-background">
      <div className="grid grid-cols-[1fr_1.2fr_1.2fr] text-xs font-mono uppercase tracking-[0.18em] text-muted bg-surface">
        <div className="px-4 py-3 md:px-6" aria-hidden />
        <div className="px-4 py-3 md:px-6 border-l border-border">{left}</div>
        <div className="px-4 py-3 md:px-6 border-l border-border text-foreground">
          {right}
        </div>
      </div>
      <ul className="divide-y divide-border">
        {rows.map((r) => (
          <li
            key={r.label}
            className="grid grid-cols-[1fr_1.2fr_1.2fr] text-sm md:text-base"
          >
            <p className="px-4 py-4 md:px-6 text-muted">{r.label}</p>
            <p className="px-4 py-4 md:px-6 border-l border-border text-muted leading-relaxed">
              {r.left}
            </p>
            <p className="px-4 py-4 md:px-6 border-l border-border text-foreground leading-relaxed">
              {r.right}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function GuideCodeBlock({
  label,
  code,
}: {
  label?: string;
  code: string;
}) {
  return (
    <div className="not-prose my-6 rounded-xl border border-border bg-surface overflow-hidden">
      {label && (
        <div className="px-4 py-2.5 border-b border-border text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
          {label}
        </div>
      )}
      <pre className="px-4 py-4 text-[13px] md:text-sm font-mono text-foreground leading-relaxed overflow-x-auto whitespace-pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function GuidePrompt({
  label,
  prompt,
}: {
  label: string;
  prompt: string;
}) {
  return (
    <div className="not-prose my-6 rounded-xl border border-border overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 bg-foreground text-background">
        <span className="text-[11px] font-mono uppercase tracking-[0.18em]">
          {label}
        </span>
        <span className="text-[11px] font-mono text-background/60 tracking-wide">
          Prompt
        </span>
      </div>
      <p className="px-4 py-5 md:px-5 md:py-6 bg-surface text-sm md:text-[15px] font-mono leading-relaxed text-foreground whitespace-pre-wrap">
        {prompt}
      </p>
    </div>
  );
}
