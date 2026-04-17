import Link from "next/link";
import { getCaseStudyNav } from "@/lib/case-studies";

export function CaseStudyNav({ slug }: { slug: string }) {
  const { prev, next } = getCaseStudyNav(slug);

  return (
    <div className="px-6 md:px-8 pt-10 pb-16 border-t border-border">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          {prev && (
            <Link
              href={`/work/${prev.slug}`}
              className="group flex flex-col gap-1 text-left p-6 bg-surface rounded-xl border border-border hover:border-foreground/30 transition-colors"
            >
              <span className="text-[11px] font-mono text-muted tracking-[0.22em] uppercase inline-flex items-center gap-2">
                <span aria-hidden>←</span> Previous
              </span>
              <span className="text-xs text-muted font-mono tracking-wider mt-3">
                {prev.company}
              </span>
              <span className="font-serif text-2xl tracking-tight text-foreground group-hover:text-accent transition-colors">
                {prev.title}.
              </span>
            </Link>
          )}
        </div>
        <div className="md:flex md:justify-end">
          {next && (
            <Link
              href={`/work/${next.slug}`}
              className="group flex flex-col gap-1 text-right p-6 bg-surface rounded-xl border border-border hover:border-foreground/30 transition-colors w-full"
            >
              <span className="text-[11px] font-mono text-muted tracking-[0.22em] uppercase inline-flex items-center gap-2 self-end">
                Next <span aria-hidden>→</span>
              </span>
              <span className="text-xs text-muted font-mono tracking-wider mt-3">
                {next.company}
              </span>
              <span className="font-serif text-2xl tracking-tight text-foreground group-hover:text-accent transition-colors">
                {next.title}.
              </span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
