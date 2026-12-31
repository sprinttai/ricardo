import Link from "next/link";
import { getCaseStudyNav, type CaseStudySlug } from "@/lib/case-studies";
import { cn } from "@/lib/utils";

export function CaseStudyNav({ slug }: { slug: CaseStudySlug }) {
  const { prev, next } = getCaseStudyNav(slug);

  return (
    <nav aria-label="Case studies" className="border-border border-t">
      <div className="mx-auto grid max-w-5xl gap-10 px-8 py-16 sm:grid-cols-2">
        {[
          { study: prev, label: "Previous" },
          { study: next, label: "Next" },
        ].map(
          ({ study, label }) =>
            study && (
              <Link
                key={label}
                href={`/work/${study.slug}`}
                className={cn(
                  "group",
                  label === "Next" && "sm:col-start-2 sm:text-right"
                )}
              >
                <span className="text-muted block text-sm">
                  {label} case study
                </span>
                <span className="text-foreground group-hover:decoration-foreground mt-1 block text-2xl font-semibold tracking-tight underline decoration-transparent decoration-2 underline-offset-4 transition-colors md:text-3xl">
                  {study.title}
                </span>
              </Link>
            )
        )}
      </div>
    </nav>
  );
}
