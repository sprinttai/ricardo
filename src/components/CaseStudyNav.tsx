import Link from "next/link";
import { getCaseStudyNav } from "@/lib/case-studies";

export function CaseStudyNav({ slug }: { slug: string }) {
  const { prev, next } = getCaseStudyNav(slug);

  return (
    <div className="px-8 py-16 border-t border-border">
      <div className="max-w-5xl mx-auto grid grid-cols-2 gap-4">
        <div>
          {prev && (
            <Link
              href={`/work/${prev.slug}`}
              className="group flex flex-col gap-1 text-left"
            >
              <span className="text-xs text-muted tracking-widest uppercase">Previous</span>
              <span className="text-sm font-medium text-muted group-hover:text-foreground transition-colors">
                {prev.company}
              </span>
              <span className="text-base font-semibold tracking-tight text-foreground group-hover:text-muted transition-colors">
                {prev.title}
              </span>
            </Link>
          )}
        </div>
        <div className="flex justify-end">
          {next && (
            <Link
              href={`/work/${next.slug}`}
              className="group flex flex-col gap-1 text-right"
            >
              <span className="text-xs text-muted tracking-widest uppercase">Next</span>
              <span className="text-sm font-medium text-muted group-hover:text-foreground transition-colors">
                {next.company}
              </span>
              <span className="text-base font-semibold tracking-tight text-foreground group-hover:text-muted transition-colors">
                {next.title}
              </span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
