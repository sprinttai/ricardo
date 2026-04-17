import type { Metadata } from "next";
import { GuideLayout } from "@/components/GuideLayout";
import {
  GuideCallout,
  GuideList,
  GuidePrompt,
  GuidePullQuote,
} from "@/components/GuideBlocks";
import { getResource } from "@/lib/resources";

const resource = getResource("prompt-guide")!;

export const metadata: Metadata = {
  title: `${resource.title} | Ricardo Ramirez`,
  description: resource.description,
  openGraph: {
    title: resource.title,
    description: resource.description,
    type: "article",
    authors: ["Ricardo Ramirez"],
  },
  twitter: {
    card: "summary_large_image",
    title: resource.title,
    description: resource.description,
  },
};

export default function PromptGuide() {
  return (
    <GuideLayout
      resource={resource}
      lead="Most people use AI like a search engine. Type a question, get an answer, either use it or complain it was not good enough. The people getting real leverage treat AI like a collaborator, and prompting like a craft. Here is the craft, compressed."
      sections={[
        {
          id: "shift",
          index: "01",
          eyebrow: "The mental model",
          heading: "From questions to briefs.",
          content: (
            <>
              <p>
                A question asks for an answer. A brief provides context, constraints, and a clear definition of what good looks like. The difference in output quality is not incremental. It is the difference between a Google result and a senior analyst's memo.
              </p>
              <p>
                The people who get great output from AI are not using secret prompts. They are writing better briefs. That is the entire skill.
              </p>
              <GuidePullQuote>
                Prompt quality is output quality. The model is not failing you. The brief is.
              </GuidePullQuote>
            </>
          ),
        },
        {
          id: "anatomy",
          index: "02",
          eyebrow: "The recipe",
          heading: "Four parts of a good prompt.",
          content: (
            <>
              <p>
                Every prompt that produces useful output has the same four elements. When an output misses, one of these is underspecified.
              </p>
              <GuideList
                items={[
                  {
                    term: "Role",
                    desc: "Who should the model think it is? \"You are a senior product strategist reviewing a pricing proposal\" produces different output than no role at all.",
                  },
                  {
                    term: "Context",
                    desc: "What do you know. What constraints exist. What you have already tried and ruled out. The more grounded context, the less the model has to guess.",
                  },
                  {
                    term: "Task",
                    desc: "Be specific. Not \"write something about onboarding\" but \"write a three-paragraph executive summary of the onboarding problems surfaced in the five interviews below.\"",
                  },
                  {
                    term: "Output format",
                    desc: "Tell it how the answer should look. Bullet points. A table. A 150-word memo. If format matters, specify it, or you will get a wall of text.",
                  },
                ]}
              />
              <GuideCallout kind="tip" title="The one-line version">
                <p>
                  Role, context, task, format. If the output is weak, audit which of those four you underspecified, fix only that, rerun. Ninety percent of bad prompts are missing one of them.
                </p>
              </GuideCallout>
            </>
          ),
        },
        {
          id: "templates",
          index: "03",
          eyebrow: "Steal these",
          heading: "Templates for PM work.",
          content: (
            <>
              <p>
                These are prompts I use weekly. Paste, fill in the brackets, iterate. They are shaped, not magic.
              </p>
              <GuidePrompt
                label="Customer research synthesis"
                prompt="You are a senior UX researcher. I am sharing N customer interview transcripts. Identify the top five friction points mentioned, group them by theme, note how frequently each appears, and flag anything a single customer said that is unusually sharp. Output as a table: Theme, Frequency, Representative Quote, Why it matters."
              />
              <GuidePrompt
                label="PRD first draft"
                prompt="You are a PM writing a PRD for engineering. Feature: [description]. Problem: [problem]. Constraints: [constraints]. Known unknowns: [open questions]. Write a PRD with sections: Overview, Problem, Goals, Non-Goals, User Stories, Open Questions. Keep it under 600 words. Assume the reader is an engineer who will ship this in two weeks."
              />
              <GuidePrompt
                label="RICE prioritization"
                prompt="I have N roadmap candidates below. For each, I will give you an estimate of Reach, Impact, Confidence, and Effort. Apply RICE scoring, show your reasoning per item in one sentence, and output a ranked list. Flag any item where my confidence looks too high relative to the evidence I provided."
              />
              <GuidePrompt
                label="Executive update, no fluff"
                prompt="You are a PM summarizing a sprint to a VP of Product. Under 150 words. Cover: what shipped, what did not ship and why, the top risk to address next sprint, one customer signal worth noting. Direct tone. No hedges. No corporate voice."
              />
            </>
          ),
        },
        {
          id: "mistakes",
          index: "04",
          eyebrow: "Fix these first",
          heading: "The four mistakes.",
          content: (
            <>
              <GuideList
                items={[
                  {
                    term: "Being vague",
                    desc: "\"Make this better\" tells the model nothing. Tell it what better means. More concise. Less hedging. Written for a non-technical audience. Be specific about the direction.",
                  },
                  {
                    term: "One-shot thinking",
                    desc: "Treat AI like a conversation, not a vending machine. If the first output misses, refine. \"Close, but too formal. Rewrite paragraph two in a direct voice, cut qualifiers.\"",
                  },
                  {
                    term: "Accepting the first draft",
                    desc: "AI first drafts are starting points. The model hedges, over-qualifies, pads. Edit it down ruthlessly. Push it to be sharper. The second pass is where the value is.",
                  },
                  {
                    term: "No constraints",
                    desc: "Unconstrained prompts produce generic output. Word counts, tone, format, audience. These are instructions, not restrictions. Give the model a shape to aim for.",
                  },
                ]}
              />
            </>
          ),
        },
        {
          id: "advanced",
          index: "05",
          eyebrow: "Going deeper",
          heading: "Advanced moves.",
          content: (
            <>
              <p>
                Once the basics are automatic, these techniques unlock output quality most people never see.
              </p>
              <GuideList
                items={[
                  {
                    term: "Ask it to think out loud",
                    desc: "\"Before you respond, list your assumptions.\" The model often hides reasoning. Make it visible. You will catch the wrong ones before they ship.",
                  },
                  {
                    term: "Steelman the opposite",
                    desc: "\"What is the strongest argument against this approach?\" Use AI to pressure-test your thinking before a meeting where you cannot afford to be wrong.",
                  },
                  {
                    term: "Persona interviews",
                    desc: "\"You are a skeptical CFO reviewing this business case. Ask me the three hardest questions.\" Simulate the reaction before the real room gets in.",
                  },
                  {
                    term: "Iterative critique",
                    desc: "\"Here is the output. Here is what I do not like about it. Revise with these specific changes.\" The conversation IS the prompt. Each turn is a refinement.",
                  },
                  {
                    term: "Constraint stacking",
                    desc: "Layer constraints. \"In 120 words, in the voice of the CEO, without using the word 'leverage,' rewrite this.\" Specificity is where clarity lives.",
                  },
                ]}
              />
              <GuidePullQuote attribution="The loop that matters">
                Write a brief. Read the output. Describe what is wrong in one sentence. Rerun. Three turns in, you have a draft worth keeping.
              </GuidePullQuote>
            </>
          ),
        },
      ]}
    />
  );
}
