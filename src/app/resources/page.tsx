import type { Metadata } from "next";
import Link from "next/link";
import { resources } from "@/lib/resources";

export const metadata: Metadata = {
  title: "Resources | Ricardo Ramirez",
  description:
    "Guides, frameworks, and playbooks from Ricardo Ramirez on AI, product operations, and the emerging Product Builder role.",
};

const featured = resources.find((r) => r.featured);
const rest = resources.filter((r) => !r.featured);

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="px-8 max-w-5xl mx-auto">
        <div className="py-8">
          <Link href="/" className="text-sm text-muted hover:text-foreground transition-colors inline-flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            Back Home
          </Link>
        </div>

        <section className="pt-8 pb-24 border-b border-border">
          <p className="text-xs text-muted tracking-widest uppercase mb-6">Resources</p>
          <h1 className="text-6xl md:text-8xl font-semibold tracking-tight text-foreground leading-none mb-8">
            Built to<br />share.
          </h1>
          <p className="text-xl text-muted max-w-2xl leading-relaxed">
            These are the frameworks, guides, and playbooks I use in my own work. I am sharing them because the best way to raise the bar is to give people better tools.
          </p>
        </section>

        {/* Featured guide */}
        {featured && (
          <section className="py-16 border-b border-border">
            <p className="text-xs text-muted tracking-widest uppercase mb-8">Featured</p>
            <Link href={`/resources/${featured.slug}`} className="group block">
              <div className="p-10 bg-foreground rounded-xl hover:bg-accent transition-colors">
                <span className="text-xs tracking-widest uppercase text-background/60 border border-background/20 rounded-md px-3 py-1 mb-6 inline-block">
                  {featured.tag}
                </span>
                <h2 className="text-4xl font-semibold tracking-tight text-background leading-tight mb-3 mt-4">
                  {featured.title}
                </h2>
                <p className="text-background/70 mb-6">{featured.subtitle}</p>
                <p className="text-background/60 max-w-xl leading-relaxed text-sm">{featured.description}</p>
                <p className="mt-8 text-sm text-background/60 group-hover:text-background/90 transition-colors inline-flex items-center gap-2">
                  Read the guide
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </p>
              </div>
            </Link>
          </section>
        )}

        {/* Rest of guides */}
        <section className="py-16 border-b border-border">
          <p className="text-xs text-muted tracking-widest uppercase mb-8">All Guides</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rest.map((r) => (
              <Link key={r.slug} href={`/resources/${r.slug}`} className="group block p-8 bg-surface rounded-xl border border-border hover:border-foreground/20 transition-colors">
                <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-2 py-0.5 mb-6 inline-block">
                  {r.tag}
                </span>
                <h3 className="text-lg font-semibold tracking-tight text-foreground mb-2 mt-3">{r.title}</h3>
                <p className="text-sm text-muted mb-4">{r.subtitle}</p>
                <p className="text-xs text-muted leading-relaxed">{r.description}</p>
                <p className="mt-6 text-xs text-muted group-hover:text-foreground transition-colors inline-flex items-center gap-1">
                  Read
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Sprintt CTA */}
        <section className="py-24">
          <div className="p-10 bg-surface rounded-xl border border-border">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="space-y-3">
                <img src="/brand/logos/png/Black logo - no background.png" alt="Sprintt" className="h-5 w-auto mb-2" />
                <p className="text-foreground font-medium">Want expert help, not just a guide?</p>
                <p className="text-sm text-muted max-w-md">
                  Sprintt is my AI consulting firm. We help product teams implement AI strategy, build operating models, and move faster. If a guide gives you questions, we have answers.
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
          <Link href="/" className="hover:text-foreground transition-colors">Back to Home</Link>
        </div>
      </footer>
    </main>
  );
}
