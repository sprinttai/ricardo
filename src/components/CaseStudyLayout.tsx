import { CaseStudyNav } from "@/components/CaseStudyNav";
import { ContentSection } from "@/components/ContentSection";
import { Demo } from "@/components/demos";
import { PageShell } from "@/components/PageShell";
import { Timeline, type Milestone } from "@/components/Timeline";
import { getCaseStudy, type CaseStudySlug } from "@/lib/case-studies";

interface CaseStudyLayoutProps {
  slug: CaseStudySlug;
  intro: string;
  metrics: { value: string; label: string; context: string }[];
  problem: React.ReactNode;
  approach: React.ReactNode;
  builtHeading?: string;
  built: { name: string; description: string }[];
  outcome: React.ReactNode;
  milestones?: Milestone[];
}

export function CaseStudyLayout({
  slug,
  intro,
  metrics,
  problem,
  approach,
  builtHeading = "What I built",
  built,
  outcome,
  milestones,
}: CaseStudyLayoutProps) {
  const study = getCaseStudy(slug);
  const facts = [
    { term: "Company", value: study.company },
    { term: "My role", value: study.role },
    { term: "Industry", value: study.sector },
  ];

  return (
    <PageShell>
      <article className="mx-auto max-w-5xl px-8 pt-32 pb-16 md:pt-36">
        <h1 className="text-foreground text-5xl leading-none font-semibold tracking-tighter sm:text-6xl md:text-8xl">
          {study.title}
        </h1>
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-16">
          <p className="text-foreground text-xl leading-relaxed md:order-2 md:col-span-2">
            {intro}
          </p>
          <dl className="space-y-4 text-sm">
            {facts.map((f) => (
              <div key={f.term}>
                <dt className="text-muted">{f.term}</dt>
                <dd className="text-foreground mt-0.5 font-medium">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="mt-16">
          <div className="border-foreground grid min-h-[31rem] overflow-hidden rounded-xl border">
            <Demo slug={slug} />
          </div>
          <figcaption className="text-muted mt-4 text-sm">
            Try it: a simplified version of the idea, running on sample data.
          </figcaption>
        </figure>

        <section aria-label="Results" className="my-24">
          <dl className="grid gap-x-8 gap-y-12 sm:grid-cols-2 md:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.label} className="flex flex-col">
                <dt className="text-foreground mt-3 leading-snug font-medium">
                  {m.label}
                </dt>
                <dd className="text-foreground order-first text-6xl leading-none font-semibold tracking-tighter">
                  {m.value}
                </dd>
                <dd className="text-muted mt-2 text-sm leading-relaxed">
                  {m.context}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <ContentSection heading="The problem">{problem}</ContentSection>
        <ContentSection heading="The approach">{approach}</ContentSection>
        <ContentSection heading={builtHeading}>
          <dl className="space-y-10">
            {built.map((b) => (
              <div key={b.name}>
                <dt className="text-foreground text-xl font-semibold tracking-tight">
                  {b.name}
                </dt>
                <dd className="mt-2">{b.description}</dd>
              </div>
            ))}
          </dl>
        </ContentSection>
        {milestones && (
          <ContentSection heading="How it unfolded">
            <Timeline items={milestones} />
          </ContentSection>
        )}
        <ContentSection heading="The outcome">{outcome}</ContentSection>
      </article>

      <CaseStudyNav slug={slug} />
    </PageShell>
  );
}
