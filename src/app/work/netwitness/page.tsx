import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudyNav } from "@/components/CaseStudyNav";

export const metadata: Metadata = {
  title: "NetWitness | Ricardo Ramirez",
  description:
    "How Ricardo Ramirez introduced a product operating model, VoC program, and data-driven decision making to a cybersecurity product org running on assumptions.",
};

const metrics = [
  {
    value: "3x",
    label: "Actionable insights per quarter",
    context: "After consolidating feedback from 6 sources into Jira Product Discovery",
  },
  {
    value: "55%",
    label: "Faster insight-to-prioritization",
    context: "Reduced time from customer signal to roadmap decision",
  },
  {
    value: "42%",
    label: "Fewer post-launch defects",
    context: "Following structured release readiness and post-launch review processes",
  },
  {
    value: "89%",
    label: "Product surface tracked in Pendo",
    context: "Up from 22% before telemetry instrumentation was prioritized",
  },
];

const pillars = [
  {
    name: "Voice of the Customer (VoC)",
    description:
      "Built the program from scratch, pulling signals from support tickets, sales calls, NPS responses, and direct interviews into a single discovery layer in Jira Product Discovery. For the first time, the team could see trends across all customer touchpoints, not just the loudest ones.",
  },
  {
    name: "Product Telemetry",
    description:
      "Integrated Pendo to instrument real user behavior across the product suite. This gave the team data on where customers were actually spending time, where they were dropping off, and which features were going unused despite appearing on roadmaps.",
  },
  {
    name: "RICE Prioritization",
    description:
      "Replaced gut-feel roadmap decisions with a structured RICE scoring model backed by VoC data and telemetry. Assumption-driven roadmap items dropped from over 70% to under 15% within two quarters.",
  },
  {
    name: "Release Readiness",
    description:
      "Introduced pre-release checklists and post-launch review rituals that enforced data governance and SDLC tracking benchmarks. Releases went out with defined success criteria, and outcomes were reviewed against them.",
  },
];

export default function NetWitnessCaseStudy() {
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
            <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">NetWitness</span>
            <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">Lead Product Operations Manager</span>
            <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">Cybersecurity</span>
            <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">B2B SaaS</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-semibold tracking-tight text-foreground leading-none mb-8">
            Building a<br />Product Org
          </h1>
          <p className="text-xl text-muted max-w-2xl leading-relaxed">
            NetWitness had deep security expertise and no product strategy. I built the operating model, the processes, and the data foundation that changed how the team made decisions.
          </p>
        </section>

        {/* Problem */}
        <section className="py-24 border-b border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div>
              <h2 className="text-xs text-muted tracking-widest uppercase mb-4">The Problem</h2>
            </div>
            <div className="md:col-span-2 space-y-4 text-muted leading-relaxed">
              <p>
                NetWitness builds serious security software: NDR, SIEM, SOAR, EDR. The people running the product org were serious security experts. What they were not was product people, and the gap showed.
              </p>
              <p>
                There was no product strategy. Roadmap decisions were driven by assumptions, internal opinions, and whoever spoke the loudest in the room. Customer feedback existed in silos across support, sales, and account teams but never got synthesized into anything actionable. The team was shipping based on instinct, not evidence.
              </p>
              <p>
                The result was a product that was technically capable but increasingly misaligned with what customers actually needed.
              </p>
            </div>
          </div>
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

        {/* Approach */}
        <section className="py-24 border-b border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div>
              <h2 className="text-xs text-muted tracking-widest uppercase mb-4">The Approach</h2>
            </div>
            <div className="md:col-span-2 space-y-4 text-muted leading-relaxed">
              <p>
                I started with the most fundamental problem: the team had no shared source of truth for what customers were experiencing. Before prioritization could be fixed, feedback had to be centralized.
              </p>
              <p>
                I built a Voice of the Customer program that pulled signals from every touchpoint, support, sales, NPS, and direct interviews, and routed them into Jira Product Discovery. Trends became visible. Friction points that had been buried in individual tickets emerged as patterns across the customer base.
              </p>
              <p>
                Alongside that, I worked on instrumenting the product with Pendo to get behavioral telemetry. What customers said they wanted and what they actually used were often different. Having both gave us a real picture.
              </p>
              <p>
                With the data infrastructure in place, I introduced RICE scoring for prioritization and built out a product strategy that gave the team a framework for making decisions instead of relitigating every roadmap item from scratch. Release readiness processes and SDLC tracking hygiene came next, closing the loop between planning and post-launch learning.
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
                The product org went from running on assumptions to running on data. Decisions were grounded in evidence from real customers, backed by behavioral telemetry, and evaluated against defined success criteria after launch.
              </p>
              <p>
                More importantly, the operating model I introduced created something durable. It was not a one-time cleanup. It was a repeatable system the team could own and improve on, built on tooling and rituals that scaled as the org did.
              </p>
            </div>
          </div>
        </section>

      </div>

      <CaseStudyNav slug="netwitness" />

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
