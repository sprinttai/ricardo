import type { Metadata } from "next";
import { ResourceLayout } from "@/components/ResourceLayout";

export const metadata: Metadata = {
  title: "Data Governance for AI Teams | Ricardo Ramirez",
  description:
    "How to govern your data when AI is involved in every decision. A framework for PMs who do not want to get burned.",
};

export default function DataGovernanceGuide() {
  return (
    <ResourceLayout
      tag="Strategy"
      title="Data Governance for AI Teams"
      subtitle="Build trust before you build product"
      intro="AI amplifies whatever data you feed it. Good data, well governed, produces insight you can act on. Bad data, ungoverned, produces confident-sounding nonsense that leads teams in the wrong direction. This guide is about the difference."
      sections={[
        {
          heading: "Why this matters now",
          content: (
            <>
              <p>
                Before AI, bad data caused bad reports. Someone would notice the
                dashboard was wrong and you would fix the underlying data.
                Painful, but contained.
              </p>
              <p>
                With AI in the loop, bad data causes bad decisions that look
                like good decisions. The model synthesizes your messy data into
                a clean, authoritative-looking answer. Nobody questions it
                because it sounds right. You ship based on it. You find out it
                was wrong later, sometimes much later.
              </p>
              <p>
                Data governance is not a compliance exercise. It is the
                foundation your AI-assisted decision-making is built on. If that
                foundation is shaky, everything on top of it is a risk.
              </p>
            </>
          ),
        },
        {
          heading: "The framework",
          content: (
            <>
              <p>Good AI data governance rests on four pillars:</p>
              <div className="mt-2 space-y-4">
                {[
                  {
                    title: "Data classification",
                    desc: "Not all data is equal. Define tiers: what is trusted and validated, what is directionally useful but imprecise, and what should never be used for decisions. Make this explicit and accessible to everyone using AI tools.",
                  },
                  {
                    title: "Source transparency",
                    desc: "Every insight surfaced by AI should be traceable to its source. If a model tells you customers are unhappy with feature X, you should be able to verify which tickets, feedback responses, or transcripts that conclusion came from.",
                  },
                  {
                    title: "Freshness standards",
                    desc: "Stale data produces stale insight. Define how old data can be before it requires revalidation. Customer sentiment from 18 months ago is not a reliable basis for a roadmap decision today.",
                  },
                  {
                    title: "Decision logging",
                    desc: "When AI output influences a product decision, log it. What was the query, what was the output, what decision was made, and what was the outcome. This creates accountability and helps you improve your governance over time.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="border-border border-b pb-4 last:border-0"
                  >
                    <p className="text-foreground mb-1 font-medium">
                      {item.title}
                    </p>
                    <p className="text-base">{item.desc}</p>
                  </div>
                ))}
              </div>
            </>
          ),
        },
        {
          heading: "Practical checklist",
          content: (
            <>
              <p>
                Use this before connecting any new data source to an AI tool:
              </p>
              <div className="mt-3 space-y-2">
                {[
                  "Is this data source documented and owned by a named person or team?",
                  "Do we understand how this data is collected and what its known limitations are?",
                  "Is it refreshed on a defined schedule, and is that schedule being met?",
                  "Are there PII or compliance concerns that restrict how this data can be used?",
                  "Have we validated that the data actually reflects what we think it reflects?",
                  "Do we have a process for flagging when AI output from this data looks wrong?",
                  "Is it clear to everyone using this data which tier of trust it belongs to?",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="border-border mt-0.5 h-4 w-4 shrink-0 rounded border" />
                    <p className="text-base">{item}</p>
                  </div>
                ))}
              </div>
            </>
          ),
        },
        {
          heading: "Common failure modes",
          content: (
            <>
              <div className="space-y-4">
                {[
                  {
                    title: "The confident wrong answer",
                    desc: "AI synthesizes contradictory or low-quality data into a single clean output. It sounds authoritative. It is wrong. Fix: trace every significant insight back to its source before acting on it.",
                  },
                  {
                    title: "The democratization trap",
                    desc: "You give everyone access to AI-powered analytics. Now everyone is drawing different conclusions from the same messy data. Fix: govern the data before you democratize access to it.",
                  },
                  {
                    title: "The training data time warp",
                    desc: "You use historical data to train a model. The world changes. The model's recommendations reflect the old world. Fix: define data freshness requirements and enforce them.",
                  },
                  {
                    title: "The undocumented pipeline",
                    desc: "Nobody knows where the data comes from, what transformations it went through, or who last validated it. Fix: document data lineage before you plug it into anything AI-related.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="border-border border-b pb-4 last:border-0"
                  >
                    <p className="text-foreground mb-1 font-medium">
                      {item.title}
                    </p>
                    <p className="text-base">{item.desc}</p>
                  </div>
                ))}
              </div>
            </>
          ),
        },
      ]}
    />
  );
}
