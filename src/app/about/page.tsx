import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Ricardo Ramirez | Product Builder & AI Consultant",
  description:
    "10+ years building products across GovTech, cybersecurity, and DevOps. Full-stack developer turned product leader, now Founder of Sprintt — an AI consulting firm in Freeport, FL.",
};

const experience = [
  {
    title: "Founder & Lead AI Consultant",
    company: "Sprintt",
    period: "Jan 2025 — Present",
    location: "Freeport, FL",
    highlights: [
      "Advise clients across content platforms and GovTech on AI product strategy, guiding LLM implementation and technology roadmap decisions.",
      "Architect multi-model AI solutions using Google Vertex AI, providing access to OpenAI, Anthropic, and Gemini models across use cases including in-product advisory features and automated decision support.",
      "Lead data governance initiatives that restructure client data assets for AI consumption, establishing pipelines and standards for enterprise LLM readiness.",
      "Connect LLM systems to client data warehouses, creating natural language interfaces for non-technical stakeholders to query complex datasets.",
    ],
  },
  {
    title: "Senior Product Operations Manager",
    company: "CloudBees",
    period: "Jul 2025 — Nov 2025",
    location: null,
    highlights: [
      "Built comprehensive product analytics infrastructure including executive dashboards surfacing adoption, retention, and feature performance metrics.",
      "Built centralized customer intelligence system aggregating feedback from client conversations, support tickets, and in-product behavior signals into monthly Voice-of-Customer briefs.",
    ],
  },
  {
    title: "Lead Product Operations Manager",
    company: "NetWitness",
    period: "Nov 2023 — May 2025",
    location: null,
    highlights: [
      "Launched research operations function from scratch in a regulated cybersecurity environment, establishing repeatable experimentation playbooks and analytics workflows that reduced time-to-insight by 40%.",
      "Built operational health monitoring system defining KPIs through SQL analysis, creating executive dashboards that translated complex technical performance into business outcomes.",
      "Partnered with legal and compliance teams on product change reviews, risk assessments, and regulatory requirements for on-premise security solutions deployed globally.",
    ],
  },
  {
    title: "Senior Product Manager",
    company: "Civix",
    period: "Oct 2021 — Nov 2023",
    location: null,
    highlights: [
      "Owned product strategy and multi-quarter roadmaps tied to activation and engagement targets across multiple states for Go Elect, a government elections platform.",
      "Reduced fraud incidents by 15% by driving adoption of security solutions including real-time anomaly detection.",
      "Achieved 25% reduction in project turnaround time through cross-functional workshops aligning engineering, operations, and sales on strategic initiatives.",
    ],
  },
  {
    title: "Product Owner",
    company: "Paul Consulting Group",
    period: "Oct 2019 — Oct 2021",
    location: null,
    highlights: [
      "Led end-to-end product introduction for a regional fuel distributor, implementing route optimization technology that reduced fuel consumption by 15%.",
      "Improved pharmaceutical ordering process efficiency by 30% for a healthcare client through an automated requisition system.",
    ],
  },
  {
    title: "Founder & Senior Product Manager",
    company: "Reef Marketing Group",
    period: "Dec 2014 — Sep 2019",
    location: null,
    highlights: [
      "Founded and operated a product and marketing consultancy serving local and regional businesses.",
    ],
  },
];

const certifications = [
  { name: "Product Manager Certified III", issuer: "Pragmatic Institute" },
  { name: "Certified Scrum Master", issuer: "Scrum Alliance" },
  { name: "AI for Product Management", issuer: "Pendo" },
];

const skillGroups = [
  {
    label: "Product",
    skills: ["Roadmap Management", "Backlog Management", "RICE Prioritization", "OKRs", "Capacity Planning", "Stakeholder Management", "Market Analysis", "Competitive Intelligence"],
  },
  {
    label: "Operations",
    skills: ["Product Analytics", "Voice of Customer", "Experimentation", "A/B Testing", "SOPs", "Governance Frameworks", "Risk Assessment", "Regulatory Compliance"],
  },
  {
    label: "Data & Tools",
    skills: ["SQL", "Snowflake", "Tableau", "Power BI", "Amplitude", "Mixpanel", "Pendo", "Segment", "Jira", "Confluence"],
  },
  {
    label: "AI & Technical",
    skills: ["LLM Implementation", "AI Product Strategy", "Data Governance", "RESTful APIs", "Google Vertex AI", "Claude Code", "SaaS", "UX"],
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="px-8 max-w-5xl mx-auto">

        {/* Back */}
        <div className="py-8">
          <Link
            href="/"
            className="text-sm text-muted hover:text-foreground transition-colors inline-flex items-center gap-2"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            Back
          </Link>
        </div>

        {/* Header */}
        <section className="pt-8 pb-24 border-b border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
            <div>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">Product Builder</span>
                <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">10+ Years</span>
                <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">Freeport, FL</span>
                <span className="text-xs tracking-widest uppercase text-muted border border-border rounded-md px-3 py-1">Available for Consulting</span>
              </div>
              <h1 className="text-6xl md:text-7xl font-semibold tracking-tight text-foreground leading-none mb-8">
                Ricardo<br />Ramirez
              </h1>
              <p className="text-xl text-muted leading-relaxed">
                I started as a developer. That is not a footnote. It shapes how I scope work, talk to engineers, and know when something is actually hard versus just poorly defined.
              </p>
            </div>
            <div className="flex justify-center md:justify-end">
              <img
                src="/brand/headshots/ricardo-ramirez-product-builder.jpg"
                alt="Ricardo Ramirez"
                className="w-full max-w-xs rounded-xl object-cover object-top aspect-[3/4]"
              />
            </div>
          </div>
        </section>

        {/* Bio */}
        <section className="py-24 border-b border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div>
              <h2 className="text-xs text-muted tracking-widest uppercase mb-4">Background</h2>
            </div>
            <div className="md:col-span-2 space-y-4 text-muted leading-relaxed">
              <p>
                I started as a full-stack developer, working across ASP.NET, PHP, and Node.js before moving into product. That background is not decorative. It gives me the vocabulary to have real technical conversations, the instinct to catch scope creep before it lands in a sprint, and the credibility to push back when something is being over-engineered.
              </p>
              <p>
                Over the next 10 years I moved through every layer of product work: developer, Product Owner, Senior PM, Product Operations Manager. I have shipped in GovTech, cybersecurity, DevOps, and healthcare. Regulated environments, high-stakes compliance, complex enterprise customers. The kind of places where bad product decisions have real consequences.
              </p>
              <p>
                In 2025 I founded Sprintt, an AI consulting firm focused on helping companies build AI product strategies and operating models that hold up past the demo. I work hands-on with clients on LLM implementation, data governance, and AI-powered product development.
              </p>
              <p>
                Accountability is not a value I list. It is how I operate. I own outcomes, not just outputs, and I expect the same from the teams I work with.
              </p>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="py-24 border-b border-border">
          <h2 className="text-xs text-muted tracking-widest uppercase mb-16">Experience</h2>
          <div className="space-y-16">
            {experience.map((role, i) => (
              <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground">{role.title}</p>
                  <p className="text-sm text-muted">{role.company}</p>
                  <p className="text-xs text-muted">{role.period}</p>
                  {role.location && (
                    <p className="text-xs text-muted">{role.location}</p>
                  )}
                </div>
                <div className="md:col-span-2">
                  <ul className="space-y-3">
                    {role.highlights.map((h, j) => (
                      <li key={j} className="text-sm text-muted leading-relaxed flex gap-3">
                        <span className="text-border mt-1.5 shrink-0">—</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education + Certs */}
        <section className="py-24 border-b border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-xs text-muted tracking-widest uppercase mb-8">Education</h2>
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">Bachelor of Science, Information Technology</p>
                <p className="text-sm text-muted">University of West Florida</p>
              </div>
            </div>
            <div>
              <h2 className="text-xs text-muted tracking-widest uppercase mb-8">Certifications</h2>
              <div className="space-y-4">
                {certifications.map((c, i) => (
                  <div key={i} className="space-y-0.5">
                    <p className="text-sm font-medium text-foreground">{c.name}</p>
                    <p className="text-sm text-muted">{c.issuer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="py-24 border-b border-border">
          <h2 className="text-xs text-muted tracking-widest uppercase mb-16">Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {skillGroups.map((group, i) => (
              <div key={i}>
                <p className="text-xs text-muted tracking-widest uppercase mb-4">{group.label}</p>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, j) => (
                    <span key={j} className="text-xs text-muted border border-border rounded-md px-3 py-1">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Dual CTA */}
        <section className="py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 bg-surface rounded-xl border border-border space-y-4">
              <p className="text-xs text-muted tracking-widest uppercase">For Recruiters</p>
              <h3 className="text-xl font-semibold tracking-tight text-foreground">Interested in hiring?</h3>
              <p className="text-sm text-muted leading-relaxed">
                10+ years across product management, product operations, and AI strategy. Open to senior product and operations roles in regulated or technical environments.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://www.linkedin.com/in/rdr7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-foreground border border-border rounded-lg px-4 py-2 hover:bg-accent hover:text-background hover:border-accent transition-colors"
                >
                  View LinkedIn
                </a>
                <a
                  href="/#contact"
                  className="text-sm text-muted hover:text-foreground transition-colors px-4 py-2"
                >
                  Send a message
                </a>
              </div>
            </div>

            <div className="p-8 bg-accent rounded-xl space-y-4">
              <p className="text-xs text-background/60 tracking-widest uppercase">For Companies</p>
              <h3 className="text-xl font-semibold tracking-tight text-background">Need an AI consultant?</h3>
              <p className="text-sm text-background/70 leading-relaxed">
                Sprintt works with companies building AI-powered products and operating models. LLM strategy, data governance, product roadmaps.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://sprintt.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm bg-background text-foreground rounded-lg px-4 py-2 hover:bg-background/90 transition-colors"
                >
                  Visit Sprintt
                </a>
                <a
                  href="/#contact"
                  className="text-sm text-background/70 hover:text-background transition-colors px-4 py-2"
                >
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        </section>

      </div>

      {/* Footer */}
      <footer className="px-8 py-8 border-t border-border">
        <div className="max-w-5xl mx-auto flex items-center justify-between text-xs text-muted">
          <span>© {new Date().getFullYear()} Ricardo Ramirez</span>
          <Link href="/" className="hover:text-foreground transition-colors">
            Back to Home
          </Link>
        </div>
      </footer>
    </main>
  );
}
