import type { Metadata } from "next";
import { ResourceLayout } from "@/components/ResourceLayout";

export const metadata: Metadata = {
  title: "The PM Prompt Guide | Ricardo Ramirez",
  description:
    "A practical guide to writing prompts that actually work. Templates, principles, and the mistakes most people make.",
};

export default function PromptGuide() {
  return (
    <ResourceLayout
      tag="AI Skills"
      title="The PM Prompt Guide"
      subtitle="Get more from every AI interaction"
      intro="Most people use AI like a search engine. They type a question, get an answer, and either use it or complain it was not good enough. The people getting real leverage from AI treat it differently. This guide covers how."
      sections={[
        {
          heading: "The core principle",
          content: (
            <>
              <p>
                AI output quality is almost entirely determined by input
                quality. Bad prompts produce bad output. The model is not
                failing you. You are failing the model.
              </p>
              <p>
                The most important shift is moving from questions to briefs. A
                question asks for an answer. A brief provides context,
                constraints, and a clear definition of what good looks like. The
                difference in output quality is not incremental. It is
                transformational.
              </p>
            </>
          ),
        },
        {
          heading: "The anatomy of a good prompt",
          content: (
            <>
              <p>Every effective prompt has four elements:</p>
              <div className="mt-2 space-y-4">
                {[
                  {
                    title: "Role",
                    desc: 'Tell the model who it is. "You are a senior product strategist" produces different output than no role at all.',
                  },
                  {
                    title: "Context",
                    desc: "What is the situation? What do you already know? What constraints exist? The more relevant context you provide, the less the model has to guess.",
                  },
                  {
                    title: "Task",
                    desc: 'Be specific about what you want. Not "write something about onboarding" but "write a 3-paragraph executive summary of the onboarding flow problems identified in these 5 customer interviews."',
                  },
                  {
                    title: "Output format",
                    desc: "Tell it how you want the answer structured. Bullet points, a table, a narrative paragraph, a numbered list. If format matters to you, specify it.",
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
          heading: "Templates for PMs",
          content: (
            <>
              {[
                {
                  label: "Customer research synthesis",
                  prompt:
                    "You are a senior UX researcher. I am going to share [N] customer interview transcripts. Identify the top 5 friction points mentioned, group them by theme, and note how frequently each appears. Output as a table with columns: Theme, Frequency, Representative Quote.",
                },
                {
                  label: "PRD first draft",
                  prompt:
                    "You are a product manager writing a PRD for an engineering team. The feature is [description]. The problem it solves is [problem]. Key constraints are [constraints]. Write a PRD with sections: Overview, Problem Statement, Goals, Non-Goals, User Stories, and Open Questions.",
                },
                {
                  label: "Roadmap prioritization",
                  prompt:
                    "I have the following [N] features to prioritize. For each, I will give you an estimated impact and effort score. Apply RICE scoring, explain your reasoning for each, and output a ranked list with a one-sentence rationale per item.",
                },
                {
                  label: "Executive update",
                  prompt:
                    "You are a PM summarizing a sprint to a VP of Product. Keep it under 150 words. Cover: what shipped, what did not ship and why, top risk to address next sprint, and one customer signal worth noting. Tone: direct, no fluff.",
                },
              ].map((t, i) => (
                <div key={i} className="space-y-2">
                  <p className="text-foreground text-sm font-medium">
                    {t.label}
                  </p>
                  <div className="bg-surface border-border overflow-x-auto rounded-lg border p-5">
                    <p className="text-foreground font-mono text-sm leading-relaxed">
                      {t.prompt}
                    </p>
                  </div>
                </div>
              ))}
            </>
          ),
        },
        {
          heading: "Common mistakes",
          content: (
            <>
              <div className="space-y-4">
                {[
                  {
                    mistake: "Being vague",
                    fix: '"Make this better" tells the model nothing. Tell it what better means: more concise, more persuasive, better suited for a non-technical audience.',
                  },
                  {
                    mistake: "One-shot thinking",
                    fix: 'Treat AI like a conversation, not a vending machine. If the first output misses, refine it. "That is close but too formal. Rewrite the second paragraph to sound more direct."',
                  },
                  {
                    mistake: "Accepting the first draft",
                    fix: "AI first drafts are starting points. The model will hedge, over-qualify, and pad. Edit it down. Push it to be sharper.",
                  },
                  {
                    mistake: "No constraints",
                    fix: "Unconstrained prompts produce generic output. Word limits, tone requirements, and format specifications are not restrictions. They are instructions.",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="border-border border-b pb-4 last:border-0"
                  >
                    <p className="text-foreground mb-1 font-medium">
                      {item.mistake}
                    </p>
                    <p className="text-base">{item.fix}</p>
                  </div>
                ))}
              </div>
            </>
          ),
        },
        {
          heading: "Advanced moves",
          content: (
            <>
              <p>
                Once you have the basics, these techniques unlock another level
                of output quality.
              </p>
              <div className="mt-2 space-y-3">
                {[
                  {
                    title: "Chain of thought",
                    desc: 'Ask the model to think step by step before giving an answer. "Before you respond, list your assumptions." This surfaces reasoning you can challenge.',
                  },
                  {
                    title: "Steelman opposing views",
                    desc: '"What is the strongest argument against this approach?" Use AI to pressure-test your thinking before you present it.',
                  },
                  {
                    title: "Persona interviews",
                    desc: '"You are a skeptical CFO reviewing this business case. Ask me the three hardest questions." Simulate stakeholder reactions before the real meeting.',
                  },
                  {
                    title: "Iterative refinement",
                    desc: '"Here is the output. Here is what I do not like about it. Revise with these specific changes." Treat the session like a working relationship, not a transaction.',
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
