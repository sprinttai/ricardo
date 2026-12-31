import type { Metadata } from "next";
import { GuideLayout } from "@/components/GuideLayout";
import {
  GuideComparison,
  GuideList,
  GuidePullQuote,
  GuideCallout,
} from "@/components/GuideBlocks";
import { getResource } from "@/lib/resources";

const resource = getResource("product-builder")!;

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

export default function ProductBuilderGuide() {
  return (
    <GuideLayout
      resource={resource}
      lead="The PM title was invented for a world where shipping a product required many specialists, and a role whose job was to keep them all pointed in one direction. That world is gone. AI collapsed the specialist dependency in a single year. What is taking the role's place I call the Product Builder, and it is the most important role in software for the next decade."
      sections={[
        {
          id: "why",
          heading: "Why this role exists.",
          content: (
            <>
              <p>
                For twenty years, the PM role was defined by{" "}
                <em>influence without authority</em>. You could not write the
                code. You could not design the interface. You could not run the
                research panel. Your leverage was the ability to align people
                who could, and ship what emerged from that alignment.
              </p>
              <p>
                That role existed because building was the constraint. Code took
                long. Design took longer. Research needed a team. Every new idea
                was expensive to test. Coordination was the only way to bend the
                cost curve, and coordination is a full-time job.
              </p>
              <p>
                AI did not make coordination obsolete. It made the constraint
                move. A skilled operator can now write production code, generate
                design variations, synthesize customer interviews, draft launch
                copy, and instrument telemetry, often in a single session. The
                expensive part is no longer the doing. It is{" "}
                <em>knowing what is worth doing</em>.
              </p>
              <GuidePullQuote attribution="RDR, after a year of watching the role change">
                The constraint used to be labor. Now it is judgment. The best
                operators learn to hold both.
              </GuidePullQuote>
            </>
          ),
        },
        {
          id: "responsibilities",
          heading: "What a Product Builder actually owns.",
          content: (
            <>
              <p>
                This is not a PM with a Cursor tab open. It is a redefined scope
                of ownership. A Product Builder holds all six of the following
                at once. A few, many PMs do today. The rest is where the role
                diverges.
              </p>
              <GuideList
                items={[
                  {
                    term: "Discovery, end to end",
                    desc: "Run the customer calls. Synthesize the transcripts. Identify the patterns. No research team required to turn signal into a prioritized opportunity map.",
                  },
                  {
                    term: "Strategy and sequencing",
                    desc: "Hold the product vision, make tradeoffs explicitly, write the roadmap in a way that aligns the team and gives engineering room to actually engineer.",
                  },
                  {
                    term: "Execution and shipping",
                    desc: "Ship the first cut yourself. Spec, prototype, review code, argue for quality. Be accountable for the thing that goes out the door, not the thing approved in planning.",
                  },
                  {
                    term: "Data and measurement",
                    desc: "Instrument the feature. Define success before launch. Pull the query when the numbers look wrong. Work in SQL and notebooks when it is faster than filing a ticket.",
                  },
                  {
                    term: "AI integration",
                    desc: "Decide where AI belongs inside the product and inside the team's workflow. Evaluate output. Keep humans in the loop where they belong.",
                  },
                  {
                    term: "Accountability for outcomes",
                    desc: "Outputs are table stakes. Outcomes are the job. If the metric did not move, it did not ship.",
                  },
                ]}
              />
              <GuideCallout kind="key" title="The signature move">
                <p>
                  A PM writes a spec and hands it to a team. A Product Builder
                  writes the spec, then builds the first version themselves with
                  AI as leverage, so by the time engineers engage, the idea has
                  met reality. This is faster, cheaper, and produces better
                  engineering collaboration.
                </p>
              </GuideCallout>
            </>
          ),
        },
        {
          id: "comparison",
          heading: "PM versus Product Builder.",
          content: (
            <>
              <p>
                The titles look similar. The jobs are not. Six dimensions where
                the role diverges:
              </p>
              <GuideComparison
                left="Traditional PM"
                right="Product Builder"
                rows={[
                  {
                    label: "Primary leverage",
                    left: "Alignment and influence",
                    right: "Output and judgment",
                  },
                  {
                    label: "First artifact",
                    left: "PRD, handed off",
                    right: "Working prototype, demoed",
                  },
                  {
                    label: "Relationship to code",
                    left: "Reviews at a distance",
                    right: "Reads it, writes it, ships it",
                  },
                  {
                    label: "Research function",
                    left: "Briefs a team",
                    right: "Runs the calls directly",
                  },
                  {
                    label: "Risk model",
                    left: "Plan more, reduce surprise",
                    right: "Validate faster, cheaper to be wrong",
                  },
                  {
                    label: "Measured by",
                    left: "Features shipped",
                    right: "Outcomes moved",
                  },
                ]}
              />
              <p>
                The PM role is not going away. It is being refactored. Teams
                that used to have three PMs and fifteen engineers will have one
                Product Builder and twelve engineers, shipping faster with less
                thrash. The operator who can hold the full picture wins.
              </p>
            </>
          ),
        },
        {
          id: "skills",
          heading: "Skills that matter, skills that do not.",
          content: (
            <>
              <p>
                A Product Builder is not trying to be a 10x engineer. They need
                enough craft to build with AI, spot bad output, and earn
                credibility with the people who do this for a living. The real
                stack is shorter than people think.
              </p>
              <GuideList
                items={[
                  {
                    term: "Prompt literacy",
                    desc: "Getting consistent, useful output from AI is a trained skill. Role, context, task, format. Iterate, do not one-shot.",
                  },
                  {
                    term: "Code literacy",
                    desc: "Enough to read a diff, run a local dev server, debug a regression, and recognize when something is being over-engineered.",
                  },
                  {
                    term: "Data literacy",
                    desc: "Read a dashboard, form a hypothesis, write a SQL query, evaluate statistical significance. If you cannot do this, you cannot defend a decision.",
                  },
                  {
                    term: "Systems thinking",
                    desc: "See how pieces connect. Anticipate second-order effects. Know the blast radius of a change before someone ships it.",
                  },
                  {
                    term: "Writing, direct and short",
                    desc: "A sharp PRD is a kindness to your team. Specs, updates, strategy: all written tight. No corporate fluff.",
                  },
                  {
                    term: "Customer empathy",
                    desc: "Stay close to real people, even when AI can impersonate the voice of the customer. The model is a mirror. The user is the ground truth.",
                  },
                ]}
              />
              <GuideCallout kind="watch" title="What is not on the list">
                <p>
                  Certifications. Stakeholder management frameworks. RICE
                  pedantry. Six-quadrant prioritization worksheets. These matter
                  where coordination is the job. Coordination is no longer the
                  job.
                </p>
              </GuideCallout>
            </>
          ),
        },
        {
          id: "fit",
          heading: "Who it is for. Who it is not.",
          content: (
            <>
              <p>
                The role is not for everyone, and pretending it is does a
                disservice to the people it genuinely fits. Two filters I have
                seen work:
              </p>
              <GuideList
                items={[
                  {
                    term: "You are willing to touch code",
                    desc: "If writing and reading code is a dealbreaker, this role is not the one. Being junior at it is fine. Refusing to engage with it is not.",
                  },
                  {
                    term: "You will ship something public that might fail",
                    desc: "Product Builders are accountable for outcomes. That means shipping things that do not work, publicly, and then fixing them. Not every PM wants that, and that is a reasonable preference to know about yourself.",
                  },
                ]}
              />
              <p className="text-foreground">
                If both are yes, this role will be the most leverage you have
                had in your career.
              </p>
            </>
          ),
        },
        {
          id: "how",
          heading: "How to become one, in 90 days.",
          content: (
            <>
              <p>
                Not a syllabus. A set of weekly moves that compound. Pick one
                per week until they are all live.
              </p>
              <GuideList
                items={[
                  {
                    term: "Weeks 1–2. Set up your agentic stack",
                    desc: "Install an AI-native dev environment. Write your first CLAUDE.md. Ship a hobby project end to end. The goal is fluency, not polish.",
                  },
                  {
                    term: "Weeks 3–4. Prototype one real thing",
                    desc: "Pick a feature you have been briefing engineers on. Build a working first version yourself. Demo it. Let the reaction inform the spec.",
                  },
                  {
                    term: "Weeks 5–6. Own one metric",
                    desc: "Choose a number tied to business outcome. Instrument it. Write the SQL yourself. Report on it weekly in your own voice.",
                  },
                  {
                    term: "Weeks 7–8. Run the research",
                    desc: "Three customer calls, recorded. Synthesize them yourself. Publish the brief. Stop briefing a research team that does not exist.",
                  },
                  {
                    term: "Weeks 9–10. Integrate AI into one workflow",
                    desc: "Pick the highest-friction weekly task your team does. Replace it with a small skill or agent. Measure the hours saved. Share the pattern.",
                  },
                  {
                    term: "Weeks 11–12. Publish the playbook",
                    desc: "Write what you learned. Internally, externally, does not matter. Signal attracts the teams that want this role, and the teams you want to work with.",
                  },
                ]}
              />
            </>
          ),
        },
        {
          id: "hard",
          heading: "Accountability is the hard part.",
          content: (
            <>
              <p>
                The skills are learnable. The tools are cheap. The mindset is
                the bottleneck, and the mindset is not complicated. It is a
                willingness to own outcomes you do not fully control.
              </p>
              <p>
                Every Product Builder I trust has shipped things that failed, in
                public, and stayed to fix them. That is not a personality trait.
                It is a decision you make before the launch so you do not have
                to make it during the postmortem.
              </p>
              <GuidePullQuote attribution="If you remember one thing">
                The best Product Builders are not the deepest specialists. They
                are the ones who can hold the full picture, and the bill when
                something breaks.
              </GuidePullQuote>
              <p>
                If you are already doing half the list above, quietly, and
                wondering why your title does not describe the work, this is
                why. The role you are doing has a name now. Use it.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
