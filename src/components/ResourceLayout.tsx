import Link from "next/link";
import { ContentSection } from "@/components/ContentSection";
import { PageShell } from "@/components/PageShell";
import { SprinttCta } from "@/components/SprinttCta";

interface Section {
  heading: string;
  content: React.ReactNode;
}

interface ResourceLayoutProps {
  tag: string;
  title: string;
  subtitle: string;
  intro: string;
  sections: Section[];
}

export function ResourceLayout({
  tag,
  title,
  subtitle,
  intro,
  sections,
}: ResourceLayoutProps) {
  return (
    <PageShell>
      <article className="mx-auto max-w-5xl px-8 pt-32 pb-16 md:pt-36">
        <p className="text-muted text-sm">
          <Link
            href="/resources"
            className="hover:text-foreground underline underline-offset-4"
          >
            Resources
          </Link>{" "}
          / {tag}
        </p>
        <h1 className="text-foreground mt-6 text-5xl leading-none font-semibold tracking-tighter sm:text-6xl md:text-8xl">
          {title}
        </h1>
        <div className="mt-10 mb-20 grid gap-4 md:grid-cols-3 md:gap-16">
          <p className="text-muted text-lg">{subtitle}</p>
          <p className="text-foreground text-xl leading-relaxed md:col-span-2">
            {intro}
          </p>
        </div>

        {sections.map((section) => (
          <ContentSection key={section.heading} heading={section.heading}>
            {section.content}
          </ContentSection>
        ))}
      </article>

      <SprinttCta
        heading="Need help putting this into practice?"
        body="Sprintt helps teams implement AI strategy, build product operating models, and ship faster."
      />
    </PageShell>
  );
}
