import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { GuideShareBar } from "@/components/GuideShareBar";
import { GuideProgress } from "@/components/GuideProgress";
import { GuideTOC } from "@/components/GuideTOC";
import {
  formatPublished,
  getRelated,
  type Resource,
} from "@/lib/resources";

interface Section {
  id: string;
  index: string;
  eyebrow?: string;
  heading: string;
  content: React.ReactNode;
}

interface Props {
  resource: Resource;
  lead: string;
  sections: Section[];
  featured?: boolean;
}

export function GuideLayout({ resource, lead, sections, featured }: Props) {
  const related = getRelated(resource.slug);
  const toc = sections.map((s) => ({
    id: s.id,
    index: s.index,
    label: s.heading.replace(/\.$/, ""),
  }));

  return (
    <main className="min-h-screen bg-background">
      <NavBar />
      <GuideProgress />

      <article>
        {/* Hero */}
        <header className="px-6 md:px-8 pt-28 md:pt-32 pb-12 md:pb-20 border-b border-border">
          <div className="max-w-3xl mx-auto">
            <div className="pb-6">
              <Link
                href="/resources"
                className="text-xs font-mono text-muted hover:text-foreground transition-colors inline-flex items-center gap-2 tracking-wide"
              >
                <span aria-hidden>←</span>
                All writing
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-mono tracking-[0.2em] uppercase text-muted mb-8">
              <span className="inline-block border border-border rounded-md px-2.5 py-1">
                {resource.tag}
              </span>
              {featured && (
                <span className="inline-block bg-foreground text-background rounded-md px-2.5 py-1">
                  Featured
                </span>
              )}
              <span aria-hidden className="text-hairline">
                ·
              </span>
              <span>{resource.readingTime} min read</span>
              <span aria-hidden className="text-hairline">
                ·
              </span>
              <span>Updated {formatPublished(resource.updated ?? resource.published)}</span>
            </div>

            <h1
              className={`display-serif leading-[0.95] text-foreground ${
                featured
                  ? "text-5xl md:text-7xl"
                  : "text-4xl md:text-6xl"
              }`}
            >
              {resource.title}.
            </h1>
            <p className="mt-5 md:mt-6 font-serif italic text-2xl md:text-3xl text-muted leading-tight">
              {resource.subtitle}
            </p>

            <p className="mt-8 md:mt-10 text-[17px] md:text-xl text-foreground leading-[1.7] md:leading-[1.7]">
              {lead}
            </p>

            {/* Author + share */}
            <div className="mt-10 md:mt-12 pt-8 border-t border-border flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-foreground text-background text-xs font-semibold tracking-tight">
                  RR
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-medium text-foreground">
                    Ricardo Ramirez
                  </p>
                  <p className="text-xs text-muted">
                    Founder, Sprintt · Product Builder
                  </p>
                </div>
              </div>
              <GuideShareBar slug={resource.slug} title={resource.title} />
            </div>
          </div>
        </header>

        {/* Takeaways */}
        <section className="px-6 md:px-8 py-10 md:py-14 bg-foreground text-background">
          <div className="max-w-3xl mx-auto">
            <p className="text-[11px] font-mono tracking-[0.22em] uppercase text-background/60 mb-6">
              TL;DR · {resource.takeaways.length} takeaways
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
              {resource.takeaways.map((t, i) => (
                <li key={i} className="flex gap-4">
                  <span className="text-[11px] font-mono tracking-widest text-background/50 pt-1.5 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-base md:text-lg font-serif leading-[1.35] text-background">
                    {t}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Body with TOC */}
        <div className="px-6 md:px-8 py-12 md:py-16">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-12 lg:gap-16">
            <GuideTOC items={toc} />
            <div className="max-w-[680px] w-full lg:mx-0 mx-auto">
              {sections.map((s) => (
                <section
                  key={s.id}
                  id={s.id}
                  className="scroll-mt-28 border-t border-border py-12 md:py-16 first:border-0 first:pt-0"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-[11px] font-mono text-muted tracking-[0.22em] uppercase">
                      §{s.index}
                    </span>
                    {s.eyebrow && (
                      <>
                        <span aria-hidden className="h-px w-8 bg-hairline" />
                        <span className="text-[11px] font-mono text-muted tracking-widest uppercase">
                          {s.eyebrow}
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="font-serif text-3xl md:text-4xl tracking-tight text-foreground mb-6 md:mb-8">
                    {s.heading}
                  </h2>
                  <div className="space-y-5 text-muted text-[17px] leading-[1.75] md:text-lg md:leading-[1.75]">
                    {s.content}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>

        {/* End-of-article footer: share + author + CTA */}
        <section className="px-6 md:px-8 py-12 md:py-16 border-t border-border bg-surface/40">
          <div className="max-w-3xl mx-auto">
            <p className="font-serif italic text-2xl md:text-3xl text-foreground leading-tight mb-8">
              If this was useful, pass it on.
            </p>
            <GuideShareBar slug={resource.slug} title={resource.title} />
            <div className="mt-10 pt-8 border-t border-border grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-6 items-center">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-foreground text-background text-sm font-semibold tracking-tight">
                RR
              </span>
              <div>
                <p className="text-sm font-medium text-foreground">
                  Ricardo Ramirez
                </p>
                <p className="text-sm text-muted leading-snug max-w-md">
                  Product Builder and Founder of Sprintt. Advising product
                  teams on AI strategy and operating models.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-foreground text-background text-sm rounded-md hover:bg-accent transition-colors"
                >
                  Work together
                  <span aria-hidden>→</span>
                </Link>
                <a
                  href="https://www.linkedin.com/in/rdr7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-border text-foreground text-sm rounded-md hover:bg-surface transition-colors"
                >
                  Follow on LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Read next */}
        {related.length > 0 && (
          <section className="px-6 md:px-8 py-16 md:py-20 border-t border-border">
            <div className="max-w-6xl mx-auto">
              <p className="text-[11px] font-mono tracking-[0.22em] uppercase text-muted mb-6">
                Read next
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/resources/${r.slug}`}
                      className="group flex flex-col h-full p-6 bg-surface rounded-xl border border-border hover:border-foreground/30 transition-colors"
                    >
                      <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-muted mb-3">
                        {r.tag} · {r.readingTime} min
                      </span>
                      <p className="font-serif text-2xl text-foreground leading-tight group-hover:text-accent transition-colors mb-2">
                        {r.title}.
                      </p>
                      <p className="text-sm text-muted leading-relaxed line-clamp-2">
                        {r.subtitle}
                      </p>
                      <span className="mt-auto pt-6 text-xs text-muted group-hover:text-foreground inline-flex items-center gap-1 transition-colors">
                        Read <span aria-hidden>→</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </article>

      <Footer />
    </main>
  );
}
