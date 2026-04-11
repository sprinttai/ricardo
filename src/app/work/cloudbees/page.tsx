import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudyNav } from "@/components/CaseStudyNav";

export const metadata: Metadata = {
  title: "CloudBees Unify | Ricardo Ramirez",
  description:
    "How Ricardo Ramirez partnered with Data Science to give product managers a natural language interface to their data, eliminating fragmented tooling and manual synthesis.",
};

const metrics = [
  {
    value: "75%",
    label: "Less time on data synthesis",
    context: "PMs reclaimed hours previously spent manually pulling and reconciling data across tools",
  },
  {
    value: "8",
    label: "Data sources unified",
    context: "Support tickets, telemetry, CRM, feedback, and more consolidated into one semantic layer",
  },
  {
    value: "92%",
    label: "Agent response efficacy",
    context: "Validated accuracy rate across query types, sufficient for trusted decision-making",
  },
  {
    value: "4hrs",
    label: "Saved per PM per week",
    context: "Average time reclaimed through natural language queries vs. manual reporting workflows",
  },
];

const pillars = [
  {
    name: "Semantic Views in Snowflake",
    description:
      "Worked with the Data Science team to design semantic views that mapped disparate data sources into a unified, queryable layer. The schema was built around how PMs actually think about their products, not how data engineers think about tables.",
  },
  {
    name: "Natural Language Interface",
    description:
      "Leveraged Snowflake Intelligence to expose the semantic layer through a conversational interface. PMs could ask business questions in plain English and receive structured, sourced answers without writing a single query.",
  },
  {
    name: "Cross-Source Synthesis",
    description:
      "A single query could now pull from support tickets, product telemetry, customer feedback, and CRM data simultaneously. Answers were synthesized across all sources, removing the need to manually stitch together exports from five different tools.",
  },
  {
    name: "Segmented Customer Insights",
    description:
      "PMs could filter by business-relevant dimensions like ARR tier, customer segment, or product line. Questions like which features are top-requested by customers over $1M ARR went from a multi-day research effort to a seconds-long query.",
  },
];

export default function CloudBeesCaseStudy() {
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
            <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">CloudBees</span>
            <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">Senior Product Operations Manager</span>
            <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">DevOps</span>
            <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">B2B SaaS</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-semibold tracking-tight text-foreground leading-none mb-8">
            Talk to<br />Your Data
          </h1>
          <p className="text-xl text-muted max-w-2xl leading-relaxed">
            Product managers at CloudBees were drowning in fragmented data. I partnered with Data Science to give them a natural language interface to everything, so the answer to any product question was a sentence away.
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
                Product managers on Unify were making decisions with incomplete information. Not because the data did not exist, but because it was spread across too many places. Support tickets lived in one tool. Product telemetry in another. Customer feedback somewhere else. CRM data in a completely separate system.
              </p>
              <p>
                Getting a complete picture of what customers were experiencing required pulling exports, building spreadsheets, and spending hours reconciling data that should have been answering questions, not creating more work. By the time the analysis was done, it was already stale.
              </p>
              <p>
                The result was product decisions that relied more on instinct and recency bias than on the actual signal sitting in the data.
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
                The real problem was not the data. It was the interface. The data existed. It just lived in a shape that required engineering skills to access and hours to interpret. My goal was to change that interface entirely.
              </p>
              <p>
                I partnered with the Data Science team to build semantic views in Snowflake, mapping all the relevant data sources into a unified layer organized around product and business concepts rather than raw table schemas. That foundation made the next step possible.
              </p>
              <p>
                We exposed that layer through Snowflake Intelligence, giving product managers a natural language query interface directly over their data. Instead of filing a data request or building a dashboard, a PM could ask: what are the top customer requests this past quarter from customers with over $1M ARR, and get a structured, sourced answer in seconds.
              </p>
              <p>
                The system was validated for efficacy before rollout. Responses had to be accurate and consistent enough to trust, not just impressive demos. We got there.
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
                Product managers on Unify went from spending hours on data assembly to getting answers in seconds. The quality of insight improved because the data was now synthesized across all sources, not cherry-picked from whichever tool was easiest to access.
              </p>
              <p>
                More than a time savings, it changed the nature of the questions PMs were asking. When the friction of getting data disappears, the questions get sharper. That shift from reactive reporting to proactive querying is where the real product value showed up.
              </p>
            </div>
          </div>
        </section>

      </div>

      <CaseStudyNav slug="cloudbees" />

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
