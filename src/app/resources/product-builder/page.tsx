import type { Metadata } from "next";
import { ResourceLayout } from "@/components/ResourceLayout";

export const metadata: Metadata = {
  title: "The Product Builder | Ricardo Ramirez",
  description:
    "AI has created a new kind of operator. Here is what the Product Builder role looks like, what it demands, and why it matters.",
};

export default function ProductBuilderGuide() {
  return (
    <ResourceLayout
      tag="Role Guide"
      title="The Product Builder"
      subtitle="A new role for a new era"
      intro="The title Product Manager was invented for a different world. One where building required large teams, long cycles, and strict separation of responsibilities. AI has changed those constraints fundamentally. What is emerging in its place is something I call the Product Builder, and I think it is the most important role in tech right now."
      sections={[
        {
          heading: "What changed",
          content: (
            <>
              <p>
                For decades, the PM role was defined by influence without
                authority. You could not write the code. You could not design
                the interface. You orchestrated people who could, and your
                leverage was your ability to align them around a shared
                direction.
              </p>
              <p>
                AI has collapsed that dependency. A skilled operator can now
                write production code, generate design variations, synthesize
                customer research, draft communications, and ship features, all
                in a single session. The constraint is no longer access to
                specialized labor. It is judgment: knowing what to build, why it
                matters, and how to evaluate whether it worked.
              </p>
              <p>
                That shift creates a new kind of operator. Not a PM who dabbles
                in AI tools, but someone who builds with AI as a primary
                capability. That is the Product Builder.
              </p>
            </>
          ),
        },
        {
          heading: "Core responsibilities",
          content: (
            <>
              <p>
                The Product Builder role combines what used to require a team:
              </p>
              <div className="mt-2 space-y-4">
                {[
                  {
                    title: "Discovery and validation",
                    desc: "Running customer interviews, synthesizing feedback, identifying patterns, and turning signal into prioritized opportunity, without a dedicated research team.",
                  },
                  {
                    title: "Strategy and roadmap",
                    desc: "Owning the product vision, making tradeoffs explicitly, and communicating the roadmap in a way that aligns stakeholders and gives engineers clarity.",
                  },
                  {
                    title: "Execution and delivery",
                    desc: "Writing specs, reviewing code, shipping features, and being accountable for what actually goes out the door, not just what gets approved in planning.",
                  },
                  {
                    title: "Data and measurement",
                    desc: "Instrumenting the product, defining success metrics, pulling analysis, and making post-launch decisions based on evidence rather than feel.",
                  },
                  {
                    title: "AI integration",
                    desc: "Identifying where AI creates leverage in the product itself and in the team's workflow. Knowing which tools to reach for, how to evaluate output quality, and where to keep humans in the loop.",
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
          heading: "Skills that matter",
          content: (
            <>
              <p>
                The Product Builder does not need to be a 10x engineer. But they
                need enough technical literacy to build with AI effectively,
                spot bad output, and earn credibility with the people they work
                alongside.
              </p>
              <div className="mt-2 space-y-3">
                {[
                  "Prompt engineering: knowing how to get consistent, high-quality output from AI tools",
                  "Data literacy: reading dashboards, forming hypotheses, evaluating statistical significance",
                  "Systems thinking: seeing how pieces connect and anticipating second-order effects",
                  "Written communication: clear specs, sharp PRDs, concise updates that do not waste people's time",
                  "Customer empathy: staying close to real users even when AI can simulate the voice of the customer",
                  "Accountability: owning outcomes, not just activities",
                ].map((skill, i) => (
                  <div key={i} className="flex gap-3">
                    <span className="text-muted mt-0.5 shrink-0 text-xs">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-base">{skill}</p>
                  </div>
                ))}
              </div>
            </>
          ),
        },
        {
          heading: "How it differs from PM",
          content: (
            <>
              <p>
                Traditional PM is a coordination role. The Product Builder is an
                execution role. That is the essential difference.
              </p>
              <p>
                A PM writes a requirements doc and hands it to a team. A Product
                Builder writes the requirements doc and then builds the first
                version themselves, using AI as leverage, so that by the time
                engineers are involved, the idea has been pressure-tested
                against reality.
              </p>
              <p>
                This does not make engineers unnecessary. It makes the
                collaboration better. Engineers spend less time interpreting
                vague requirements and more time solving hard problems. The
                Builder has skin in the game on the output, not just the plan.
              </p>
              <p>
                The other difference is speed. A Product Builder can move from
                insight to prototype in hours. That compression changes how you
                think about risk. You do not need to plan as much when you can
                validate faster.
              </p>
            </>
          ),
        },
        {
          heading: "How to become one",
          content: (
            <>
              <p>
                If you are coming from a PM background, the investment is in
                building. Pick up Claude Code, Cursor, or a similar AI-native
                development tool and build something real. It does not have to
                be impressive. It has to be finished.
              </p>
              <p>
                If you are coming from an engineering background, the investment
                is in judgment. Practice the upstream work: talking to
                customers, writing strategy, making tradeoff decisions
                explicitly, and communicating them clearly.
              </p>
              <p>
                The Product Builder role rewards range. The people who will be
                most valuable are not the deepest specialists. They are the ones
                who can hold the full picture and move fluidly between layers of
                the stack.
              </p>
              <p>
                This is not a comfortable role. It requires you to be
                accountable for things you did not fully control. That
                accountability is also why it is worth pursuing.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
