import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudyNav } from "@/components/CaseStudyNav";

export const metadata: Metadata = {
  title: "Go Elect | Ricardo Ramirez",
  description:
    "How Ricardo Ramirez reshaped a collection of state-specific election projects into a scalable, multi-state product at Civix.",
};

const metrics = [
  {
    value: "3",
    label: "States on one codebase",
    context: "Launched from a single platform where each previously required its own project",
  },
  {
    value: "85%",
    label: "Faster state onboarding",
    context: "Feature flag configuration replaced full custom builds for every new state",
  },
  {
    value: "70%",
    label: "Less dev time per state",
    context: "Shared architecture eliminated redundant development work across deployments",
  },
  {
    value: "60%",
    label: "Fewer support escalations",
    context: "Consistent product behavior across states reduced state-specific issues significantly",
  },
];

const modules = [
  {
    name: "Election Management",
    description:
      "Simplified the full range of election processes, giving officials a single system to manage everything from polling station setup to voting day operations and post-election reporting.",
  },
  {
    name: "Intelligent Voter Information System (IVIS)",
    description:
      "Empowered election officials to accumulate, report, and securely share election results in real time, replacing fragmented, manual reporting workflows.",
  },
  {
    name: "Results Reporting",
    description:
      "Gave officials a reliable, auditable way to publish accurate results as they came in, with security and compliance built into the data pipeline.",
  },
  {
    name: "Voter Registration",
    description:
      "Supported the full registration lifecycle with analytical functions, absentee ballot management, and personal voter portals that put citizens in control of their own data.",
  },
];

export default function CivixCaseStudy() {
  return (
    <main className="min-h-screen bg-background">
      <div className="px-8 max-w-5xl mx-auto">

        {/* Back */}
        <div className="py-8">
          <Link
            href="/#work"
            className="text-sm text-muted hover:text-foreground transition-colors inline-flex items-center gap-2"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            Back to Work
          </Link>
        </div>

        {/* Header */}
        <section className="pt-8 pb-24 border-b border-border">
          <div className="flex flex-wrap gap-3 mb-8">
            <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">Civix</span>
            <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">Senior Product Manager</span>
            <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">GovTech</span>
            <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">B2G SaaS</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-semibold tracking-tight text-foreground leading-none mb-8">
            Go Elect
          </h1>
          <p className="text-xl text-muted max-w-2xl leading-relaxed">
            Turning a fragmented collection of state-specific election projects into a single, scalable product built to serve multiple states at once.
          </p>
        </section>

        {/* Metrics */}
        <section className="py-24 border-b border-border">
          <h2 className="text-xs text-muted tracking-widest uppercase mb-16">Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {metrics.map((m, i) => (
              <div key={i} className="space-y-2">
                <p className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground">{m.value}</p>
                <p className="text-sm font-medium text-foreground">{m.label}</p>
                <p className="text-xs text-muted leading-relaxed">{m.context}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Problem */}
        <section className="py-24 border-b border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div>
              <h2 className="text-xs text-muted tracking-widest uppercase mb-4">The Problem</h2>
            </div>
            <div className="md:col-span-2 space-y-4 text-muted leading-relaxed">
              <p>
                Civix had election work across multiple states. The problem was that each state was essentially its own project. There was no shared foundation, no common architecture, and no way to ship an improvement to one state without doing the work again for the next.
              </p>
              <p>
                The ask was clear but hard to execute: take what existed, understand what each state actually needed, and find a product path forward that scaled. Not a rebuild for its own sake, but a real product that could grow a portfolio of clients without growing a portfolio of one-off codebases.
              </p>
            </div>
          </div>
        </section>

        {/* Approach */}
        <section className="py-24 border-b border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div>
              <h2 className="text-xs text-muted tracking-widest uppercase mb-4">The Approach</h2>
            </div>
            <div className="md:col-span-2 space-y-4 text-muted leading-relaxed">
              <p>
                I started with requirements. Not assumptions. I worked directly with each state to understand what they were doing, what they needed, and where the real differences were versus what just looked different on the surface.
              </p>
              <p>
                That cross-state analysis revealed a clear pattern: the core processes were consistent. The variation was in configuration, not capability. That insight drove the architecture decision: a microservice-based platform with feature flags, where states could get the full Go Elect suite or a scoped subset depending on their needs.
              </p>
              <p>
                From there I built the roadmap for Go Elect from the ground up, prioritizing the four core modules that covered the full election lifecycle. Each module was designed to stand alone or work as part of the broader portfolio.
              </p>
            </div>
          </div>
        </section>

        {/* Product modules */}
        <section className="py-24 border-b border-border">
          <h2 className="text-xs text-muted tracking-widest uppercase mb-16">The Product</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {modules.map((mod, i) => (
              <div key={i} className="p-8 bg-surface rounded-xl border border-border">
                <p className="text-xs text-muted tracking-widest uppercase mb-4">Module {String(i + 1).padStart(2, "0")}</p>
                <h3 className="text-lg font-semibold tracking-tight text-foreground mb-3">{mod.name}</h3>
                <p className="text-sm text-muted leading-relaxed">{mod.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Outcome */}
        <section className="py-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div>
              <h2 className="text-xs text-muted tracking-widest uppercase mb-4">The Outcome</h2>
            </div>
            <div className="md:col-span-2 space-y-4 text-muted leading-relaxed">
              <p>
                Go Elect became the first true election product at Civix built to serve multiple states from a single codebase. The modular architecture meant a new state could be onboarded through configuration, not custom development.
              </p>
              <p>
                What started as a collection of siloed state projects became a scalable product line, giving Civix a real competitive foundation in the government elections space.
              </p>
            </div>
          </div>
        </section>

      </div>

      <CaseStudyNav slug="civix" />

      {/* Footer */}
      <footer className="px-8 py-8 border-t border-border">
        <div className="max-w-5xl mx-auto flex items-center justify-between text-xs text-muted">
          <span>© {new Date().getFullYear()} Ricardo Ramirez</span>
          <Link href="/#work" className="hover:text-foreground transition-colors">
            Back to Work
          </Link>
        </div>
      </footer>
    </main>
  );
}
