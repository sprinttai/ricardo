import Link from "next/link";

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

export function ResourceLayout({ tag, title, subtitle, intro, sections }: ResourceLayoutProps) {
  return (
    <main className="min-h-screen bg-background">
      <div className="px-8 max-w-5xl mx-auto">
        <div className="py-8">
          <Link
            href="/resources"
            className="text-sm text-muted hover:text-foreground transition-colors inline-flex items-center gap-2"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            Back to Resources
          </Link>
        </div>

        <section className="pt-8 pb-24 border-b border-border">
          <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1 mb-8 inline-block">
            {tag}
          </span>
          <h1 className="text-6xl md:text-7xl font-semibold tracking-tight text-foreground leading-none mb-4 mt-6">
            {title}
          </h1>
          <p className="text-xl text-muted mb-8">{subtitle}</p>
          <p className="text-base text-muted max-w-2xl leading-relaxed">{intro}</p>
        </section>

        {sections.map((section, i) => (
          <section key={i} className="py-16 border-b border-border last:border-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              <div>
                <h2 className="text-xs text-muted tracking-widest uppercase sticky top-28">{section.heading}</h2>
              </div>
              <div className="md:col-span-2 text-muted leading-relaxed space-y-4">
                {section.content}
              </div>
            </div>
          </section>
        ))}

        {/* Sprintt CTA */}
        <section className="py-24">
          <div className="p-10 bg-surface rounded-xl border border-border">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="space-y-2">
                <img src="/brand/logos/png/Black logo - no background.png" alt="Sprintt" className="h-5 w-auto mb-4" />
                <p className="text-foreground font-medium">Need help putting this into practice?</p>
                <p className="text-sm text-muted max-w-md">
                  Sprintt helps teams implement AI strategy, build product operating models, and ship faster. Reach out for a consultation.
                </p>
              </div>
              <a
                href="https://sprintt.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-3 px-6 py-3 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-accent transition-colors"
              >
                Visit Sprintt
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </div>

      <footer className="px-8 py-8 border-t border-border">
        <div className="max-w-5xl mx-auto flex items-center justify-between text-xs text-muted">
          <span>© {new Date().getFullYear()} Ricardo Ramirez</span>
          <Link href="/resources" className="hover:text-foreground transition-colors">
            Back to Resources
          </Link>
        </div>
      </footer>
    </main>
  );
}
