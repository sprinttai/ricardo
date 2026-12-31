import type { ReactNode } from "react";

interface PullQuoteProps {
  children: ReactNode;
  attribution?: string;
}

export function GuidePullQuote({ children, attribution }: PullQuoteProps) {
  return (
    <figure className="border-foreground my-12 border-y py-10 md:my-14">
      <blockquote className="text-foreground text-3xl leading-tight font-semibold tracking-tight text-balance md:text-4xl md:leading-tight">
        “{children}”
      </blockquote>
      {attribution && (
        <figcaption className="text-muted mt-5 text-sm">
          {attribution}
        </figcaption>
      )}
    </figure>
  );
}

const calloutLabels = { key: "Key point", watch: "Watch out", tip: "Tip" };

interface CalloutProps {
  kind?: keyof typeof calloutLabels;
  title: string;
  children: ReactNode;
}

export function GuideCallout({ kind = "key", title, children }: CalloutProps) {
  return (
    <aside
      aria-label={calloutLabels[kind]}
      className="border-foreground my-8 border-l-4 py-1 pl-6"
    >
      <p className="text-foreground text-lg font-semibold">
        {calloutLabels[kind]}: {title}
      </p>
      <div className="mt-2 space-y-3 text-base leading-relaxed">{children}</div>
    </aside>
  );
}

export function GuideList({
  items,
}: {
  items: { term: string; desc: string }[];
}) {
  return (
    <dl className="border-border my-8 border-t">
      {items.map((item) => (
        <div key={item.term} className="border-border border-b py-5">
          <dt className="text-foreground text-lg leading-snug font-semibold">
            {item.term}
          </dt>
          <dd className="mt-1.5 text-base leading-relaxed">{item.desc}</dd>
        </div>
      ))}
    </dl>
  );
}

interface ComparisonProps {
  left: string;
  right: string;
  rows: { label: string; left: string; right: string }[];
}

export function GuideComparison({ left, right, rows }: ComparisonProps) {
  return (
    <table className="border-foreground my-8 w-full table-fixed border-separate border-spacing-0 overflow-hidden rounded-xl border text-left text-sm md:text-base">
      <thead>
        <tr>
          <th scope="col" className="w-[28%] bg-white p-3 md:p-5">
            <span className="sr-only">What differs</span>
          </th>
          <th
            scope="col"
            className="text-foreground bg-white p-3 font-semibold md:p-5"
          >
            {left}
          </th>
          <th
            scope="col"
            className="bg-foreground text-background p-3 font-semibold md:p-5"
          >
            {right}
          </th>
        </tr>
      </thead>
      <tbody className="align-top leading-snug">
        {rows.map((r) => (
          <tr key={r.label}>
            <th
              scope="row"
              className="border-border border-t bg-white p-3 font-normal md:p-5"
            >
              {r.label}
            </th>
            <td className="border-border border-t bg-white p-3 md:p-5">
              {r.left}
            </td>
            <td className="bg-foreground text-background border-t border-white/20 p-3 md:p-5">
              {r.right}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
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
    <figure className="border-border my-8 overflow-hidden rounded-xl border bg-white">
      {label && (
        <figcaption className="border-border border-b px-5 py-3 text-sm">
          {label}
        </figcaption>
      )}
      <pre
        tabIndex={0}
        className="text-foreground overflow-x-auto p-5 font-mono text-sm leading-relaxed"
      >
        <code>{code}</code>
      </pre>
    </figure>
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
    <figure className="border-foreground my-8 overflow-hidden rounded-xl border">
      <figcaption className="bg-foreground text-background px-5 py-3 text-sm font-medium">
        {label}
      </figcaption>
      <p className="text-foreground bg-white p-5 font-mono text-sm leading-relaxed whitespace-pre-wrap">
        {prompt}
      </p>
    </figure>
  );
}
