import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudyNav } from "@/components/CaseStudyNav";

export const metadata: Metadata = {
  title: "AI-Guided Intake | Ricardo Ramirez",
  description:
    "How Ricardo Ramirez introduced an AI agent to a GovTech platform, replacing tedious manual intake forms with a guided, accessible conversational experience.",
};

const metrics = [
  {
    value: "68%",
    label: "Faster intake completion",
    context: "Average time to complete a full intake workflow dropped significantly after AI guidance was introduced",
  },
  {
    value: "82%",
    label: "Fewer data entry errors",
    context: "Guided input reduced re-entry and correction cycles that were common with unassisted form completion",
  },
  {
    value: "91%",
    label: "Intake completion rate",
    context: "Up from 61% before the AI agent, driven by reduced friction and real-time assistance",
  },
  {
    value: "3x",
    label: "Faster worker onboarding",
    context: "New government workers reached proficiency significantly faster with a guided system vs. manual training",
  },
];

const pillars = [
  {
    name: "Conversational Intake Agent",
    description:
      "Replaced static, multi-page forms with an AI agent that walked users through the intake process step by step. The agent asked questions in plain language, confirmed inputs, and moved users forward without requiring them to interpret complex form fields on their own.",
  },
  {
    name: "Repetition Reduction",
    description:
      "Identified the most common points of redundant input across workflows and engineered the agent to carry context forward. Information entered once was referenced, not re-requested, eliminating the repetition that was the biggest source of user frustration.",
  },
  {
    name: "Accessibility-First Design",
    description:
      "Designed the agent interaction model to meet the accessibility requirements of a government product serving users with disabilities. Keyboard navigation, screen reader compatibility, and simplified language were built into the experience from the ground up.",
  },
  {
    name: "Guided Completion Logic",
    description:
      "The agent understood which fields were required, which were conditional, and where users historically dropped off. It proactively surfaced guidance at the right moments, reducing incomplete submissions and the back-and-forth that followed them.",
  },
];

export default function GovTechAICaseStudy() {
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
            <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">Confidential Client</span>
            <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">Lead AI Consultant</span>
            <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">GovTech</span>
            <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">via Sprintt</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-semibold tracking-tight text-foreground leading-none mb-8">
            Government,<br />Simplified
          </h1>
          <p className="text-xl text-muted max-w-2xl leading-relaxed">
            A GovTech platform built for intake workflows had a usability problem. Forms were repetitive, inaccessible, and exhausting. I introduced an AI agent that changed the experience entirely.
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
                Government intake workflows are inherently complex. The information required is detailed, the stakes are high, and the people using the system range from experienced case workers to first-day employees to individuals with varying abilities navigating the process themselves.
              </p>
              <p>
                The platform had grown in functionality but not in usability. Forms were long, repetitive, and unforgiving. The same information was requested multiple times across different screens. There was no guidance, no context, and no accommodation for users who needed assistance.
              </p>
              <p>
                Workers were spending more time fighting the system than actually doing their jobs. Incomplete submissions, re-entry cycles, and training overhead were all symptoms of the same root cause: the product was built around data requirements, not around the humans filling them in.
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
                The interface needed to change. Not the underlying data model, not the compliance requirements — just the way users interacted with it.
              </p>
              <p>
                I designed a solution around an AI agent that sat in front of the intake workflow and guided users through it conversationally. Instead of presenting a wall of form fields, the agent asked one question at a time, confirmed answers, carried context forward, and surfaced help exactly when it was needed.
              </p>
              <p>
                Accessibility was treated as a core requirement, not an afterthought. The agent interaction model was built to support users with disabilities from the start, including screen reader compatibility, keyboard-only navigation, and plain language throughout.
              </p>
              <p>
                Redundant input was identified and eliminated. Information the system already had, or could infer, was never asked again. That single change removed the most cited frustration in user feedback.
              </p>
            </div>
          </div>
        </section>

        {/* Pillars */}
        <section className="py-24 border-b border-border">
          <h2 className="text-xs text-muted tracking-widest uppercase mb-16">What Was Built</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((p, i) => (
              <div key={i} className="p-8 bg-surface rounded-xl border border-border">
                <p className="text-xs text-muted tracking-widest uppercase mb-4">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="text-lg font-semibold tracking-tight text-foreground mb-3">{p.name}</h3>
                <p className="text-sm text-muted leading-relaxed">{p.description}</p>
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
                Intake completion rates climbed and error rates dropped. Workers moved through the process faster and with less frustration. The accessibility gaps that had excluded some users entirely were closed.
              </p>
              <p>
                What changed was not the data the platform collected. What changed was the experience of providing it. That distinction matters in government software, where you cannot ask users to just switch tools. You have to meet them where they are and make the process work for all of them.
              </p>
              <p className="text-xs text-muted italic pt-2">
                Client details are confidential. This case study has been shared with permission.
              </p>
            </div>
          </div>
        </section>

      </div>

      <CaseStudyNav slug="govtech-ai" />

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
