import type { Metadata } from "next";
import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { resources } from "@/lib/resources";

export const metadata: Metadata = {
  title: "Writing | Ricardo Ramirez",
  description:
    "Guides, frameworks, and playbooks from Ricardo Ramirez on AI, product operations, and the emerging Product Builder role.",
};

const featured = resources.find((r) => r.featured);
const rest = resources.filter((r) => !r.featured);

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-background">
      <NavBar />
      <div className="px-6 md:px-8 pt-28 max-w-6xl mx-auto">
        {/* Header */}
        <section className="pt-6 pb-20 md:pb-24 border-b border-border">
          <p className="text-[11px] font-mono tracking-[0.24em] uppercase text-muted mb-6">
            Writing · Guides · Playbooks
          </p>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
            <h1 className="md:col-span-8 display-serif text-6xl md:text-[7.5rem] leading-[0.88] text-foreground">
              Built to
              <br />
              <span className="italic text-muted">share.</span>
            </h1>
            <p className="md:col-span-4 text-base md:text-lg text-muted leading-relaxed">
              These are the frameworks, guides, and playbooks I use in my own
              work. The best way to raise the bar is to give people better
              tools.
            </p>
          </div>
        </section>

        {/* Featured */}
        {featured && (
          <section className="py-16 md:py-20 border-b border-border">
            <p className="text-[11px] font-mono tracking-[0.24em] uppercase text-muted mb-8">
              Featured
            </p>
            <Link
              href={`/resources/${featured.slug}`}
              className="group block"
            >
              <div className="p-8 md:p-12 bg-foreground text-background rounded-2xl hover:bg-accent transition-colors relative overflow-hidden">
                <div
                  aria-hidden
                  className="absolute inset-0 pointer-events-none opacity-[0.06]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle, #FAFAFA 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <div className="relative">
                  <div className="flex flex-wrap items-center gap-3 mb-8">
                    <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-background/60 border border-background/20 rounded-md px-2.5 py-1">
                      {featured.tag}
                    </span>
                    <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-background/50">
                      {featured.readingTime} min read
                    </span>
                  </div>
                  <h2 className="font-serif text-4xl md:text-6xl leading-[0.95] tracking-tight">
                    {featured.title}.
                  </h2>
                  <p className="mt-6 text-lg text-background/75 max-w-xl">
                    {featured.subtitle}
                  </p>
                  <p className="mt-3 text-sm text-background/60 max-w-xl leading-relaxed">
                    {featured.description}
                  </p>
                  <p className="mt-10 text-sm text-background/70 group-hover:text-background transition-colors inline-flex items-center gap-2">
                    Read the guide
                    <span
                      aria-hidden
                      className="transition-transform group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </p>
                </div>
              </div>
            </Link>
          </section>
        )}

        {/* All Guides */}
        <section className="py-16 md:py-20 border-b border-border">
          <p className="text-[11px] font-mono tracking-[0.24em] uppercase text-muted mb-8">
            All Guides · {rest.length}
          </p>
          <ul className="border-t border-border">
            {rest.map((r, i) => (
              <li key={r.slug} className="border-b border-border">
                <Link
                  href={`/resources/${r.slug}`}
                  className="group grid grid-cols-12 items-center gap-4 md:gap-8 py-6 md:py-7 hover:bg-surface/60 -mx-4 px-4 md:-mx-6 md:px-6 rounded-lg transition-colors"
                >
                  <span className="col-span-2 md:col-span-1 text-[11px] font-mono text-muted tracking-widest">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="col-span-10 md:col-span-3 text-[10px] md:text-[11px] font-mono tracking-[0.2em] uppercase text-muted leading-relaxed">
                    {r.tag}
                    <br className="hidden md:block" />
                    <span className="md:block hidden text-muted/80">
                      {r.readingTime} min
                    </span>
                  </span>
                  <span className="col-span-12 md:col-span-6">
                    <p className="font-serif text-2xl md:text-3xl text-foreground leading-tight group-hover:text-accent transition-colors">
                      {r.title}
                    </p>
                    <p className="text-sm text-muted mt-1 md:mt-2">
                      {r.subtitle}
                    </p>
                  </span>
                  <span className="col-span-12 md:col-span-2 flex md:justify-end items-center gap-1.5 text-xs text-muted group-hover:text-foreground transition-colors">
                    Read
                    <span
                      aria-hidden
                      className="transition-transform group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Sprintt CTA */}
        <section className="py-20 md:py-24">
          <div className="p-8 md:p-12 bg-surface rounded-2xl border border-border">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="space-y-3 max-w-lg">
                <img
                  src="/brand/logos/svg/Black logo - no background.svg"
                  alt="Sprintt"
                  className="h-6 w-auto mb-2"
                />
                <h3 className="font-serif text-3xl md:text-4xl text-foreground leading-tight">
                  Want expert help, not just a guide?
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  Sprintt is my AI consulting firm. If a guide gives you
                  questions, we have answers.
                </p>
              </div>
              <a
                href="https://sprintt.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background text-sm rounded-lg hover:bg-accent transition-colors"
              >
                Visit Sprintt
                <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
