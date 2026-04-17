import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";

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
    <main className="min-h-screen bg-background">
      <NavBar />
      <div className="px-6 md:px-8 pt-28 max-w-6xl mx-auto">
        <div className="pb-4">
          <Link
            href="/resources"
            className="text-xs font-mono text-muted hover:text-foreground transition-colors inline-flex items-center gap-2 tracking-wide"
          >
            <span aria-hidden>←</span>
            All writing
          </Link>
        </div>

        <section className="pt-6 pb-20 md:pb-24 border-b border-border">
          <span className="text-[11px] font-mono tracking-[0.22em] uppercase text-muted border border-border rounded-md px-3 py-1 mb-8 inline-block">
            {tag}
          </span>
          <h1 className="display-serif text-5xl md:text-7xl leading-[0.95] text-foreground mb-6 mt-6">
            {title}.
          </h1>
          <p className="text-xl text-muted mb-6 italic font-serif">
            {subtitle}
          </p>
          <p className="text-base md:text-lg text-muted max-w-2xl leading-relaxed">
            {intro}
          </p>
        </section>

        {sections.map((section, i) => (
          <section
            key={i}
            className="py-16 md:py-20 border-b border-border last:border-0"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
              <div className="md:col-span-4">
                <p className="text-[11px] font-mono tracking-[0.22em] uppercase text-muted mb-2">
                  §{String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="font-serif italic text-3xl md:text-4xl tracking-tight text-foreground sticky top-28">
                  {section.heading}.
                </h2>
              </div>
              <div className="md:col-span-8 text-muted leading-relaxed text-base md:text-lg space-y-4">
                {section.content}
              </div>
            </div>
          </section>
        ))}

        {/* Sprintt CTA */}
        <section className="py-20 md:py-24">
          <div className="p-8 md:p-12 bg-surface rounded-2xl border border-border">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="space-y-3 max-w-lg">
                <img
                  src="/brand/logos/svg/Black logo - no background.svg"
                  alt="Sprintt"
                  className="h-5 w-auto mb-2"
                />
                <h3 className="font-serif text-2xl md:text-3xl text-foreground leading-tight">
                  Need help putting this into practice?
                </h3>
                <p className="text-sm text-muted max-w-md">
                  Sprintt helps teams implement AI strategy, build product
                  operating models, and ship faster.
                </p>
              </div>
              <a
                href="https://sprintt.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background text-sm rounded-lg hover:bg-accent transition-colors"
              >
                Visit Sprintt <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
