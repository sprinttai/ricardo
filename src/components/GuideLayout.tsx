import Link from "next/link";
import { GuideProgress } from "@/components/GuideProgress";
import { GuideShareBar } from "@/components/GuideShareBar";
import { GuideTOC } from "@/components/GuideTOC";
import { PageShell } from "@/components/PageShell";
import { ResourceList } from "@/components/ResourceList";
import { SprinttCta } from "@/components/SprinttCta";
import { formatPublished, getRelated, type Resource } from "@/lib/resources";

interface Section {
  id: string;
  heading: string;
  content: React.ReactNode;
}

interface GuideLayoutProps {
  resource: Resource;
  lead: string;
  sections: Section[];
}

/** Shared layout for every guide. Pages supply content only. */
export function GuideLayout({ resource, lead, sections }: GuideLayoutProps) {
  const toc = sections.map((s) => ({
    id: s.id,
    label: s.heading.replace(/\.$/, ""),
  }));

  return (
    <PageShell>
      <GuideProgress />
      <article className="mx-auto max-w-5xl px-8 pt-32 pb-20 md:pt-36">
        <header>
          <p className="text-muted text-sm">
            <Link
              href="/resources"
              className="hover:text-foreground underline underline-offset-4"
            >
              Resources
            </Link>{" "}
            / {resource.tag}
          </p>
          <h1 className="text-foreground mt-6 text-5xl leading-none font-semibold tracking-tighter sm:text-6xl md:text-8xl">
            {resource.title}
          </h1>
          <p className="text-muted mt-6 text-2xl leading-snug tracking-tight md:text-3xl">
            {resource.subtitle}
          </p>
          <p className="text-foreground mt-10 max-w-3xl text-lg leading-relaxed md:text-xl md:leading-relaxed">
            {lead}
          </p>
          <div className="mt-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <p className="text-muted text-sm">
              {resource.readingTime} minute read, updated{" "}
              {formatPublished(resource.updated ?? resource.published)}
            </p>
            <GuideShareBar slug={resource.slug} title={resource.title} />
          </div>
        </header>

        <section className="bg-foreground text-background mt-12 rounded-xl p-8 md:p-12">
          <h2 className="text-xl font-semibold tracking-tight">
            The short version
          </h2>
          <ul className="mt-6 grid gap-x-12 gap-y-5 md:grid-cols-2">
            {resource.takeaways.map((t) => (
              <li
                key={t}
                className="border-t border-white/25 pt-4 text-lg leading-snug"
              >
                {t}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-16 grid gap-16 md:mt-20 lg:grid-cols-[13rem_1fr]">
          <GuideTOC items={toc} />
          <div className="min-w-0 space-y-16 md:space-y-20">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2 className="text-foreground text-3xl leading-tight font-semibold tracking-tight md:text-4xl md:leading-tight">
                  {s.heading}
                </h2>
                <div className="text-muted mt-6 max-w-2xl space-y-5 text-lg leading-relaxed">
                  {s.content}
                </div>
              </section>
            ))}
          </div>
        </div>

        <section className="mt-24">
          <h2 className="text-foreground mb-8 text-3xl font-semibold tracking-tight">
            Read next
          </h2>
          <ResourceList items={getRelated(resource.slug)} />
        </section>
      </article>

      <SprinttCta
        heading="Need help putting this into practice?"
        body="Sprintt helps teams implement AI strategy, build product operating models, and ship faster."
      />
    </PageShell>
  );
}
