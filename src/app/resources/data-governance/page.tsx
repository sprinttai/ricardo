import type { Metadata } from "next";
import { GuideLayout } from "@/components/GuideLayout";
import {
  GuideCallout,
  GuideList,
  GuidePullQuote,
} from "@/components/GuideBlocks";
import { getResource } from "@/lib/resources";

const resource = getResource("data-governance")!;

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

export default function DataGovernanceGuide() {
  return (
    <GuideLayout
      resource={resource}
      lead="Before AI, bad data caused bad reports. Painful, but visible. With AI in the loop, bad data causes confident, well-formatted, authoritative-sounding nonsense that nobody questions until the decision already shipped. Governance is the foundation your AI-assisted stack is built on. If it is shaky, everything on top of it is risk."
      sections={[
        {
          id: "why",
          heading: "Why this matters now.",
          content: (
            <>
              <p>
                In the pre-AI stack, data quality failures looked like
                dashboards with obvious errors. A number looked wrong. Someone
                flagged it. You traced it back. Painful, but contained.
              </p>
              <p>
                In an AI-native stack, the same bad data does not produce
                visible errors. It produces a clean, synthesized, confident
                answer that sounds right. The LLM smooths the edges. Nobody
                questions the output because the output sounds correct. You ship
                based on it, and find out later, sometimes much later, that it
                was wrong.
              </p>
              <GuidePullQuote>
                Bad data used to produce bad reports. Now it produces bad
                decisions that look like good ones.
              </GuidePullQuote>
              <p>
                That shift is why governance stopped being a compliance exercise
                and became a product concern. If you are a PM, this is yours to
                hold.
              </p>
            </>
          ),
        },
        {
          id: "framework",
          heading: "A framework that survives contact.",
          content: (
            <>
              <p>
                Every governance program I have shipped in the last three years
                reduces to these five pillars. Skip one, and you will rediscover
                why it was there.
              </p>
              <GuideList
                items={[
                  {
                    term: "Ownership",
                    desc: "Every dataset has a named owner, accountable for accuracy and access. Not a team. A person. If ownership is ambiguous, the data is untrustworthy by default.",
                  },
                  {
                    term: "Quality",
                    desc: "Freshness, completeness, validity, and uniqueness. Tested in the pipeline, not in the dashboard. A breakage is an incident, not a backlog ticket.",
                  },
                  {
                    term: "Lineage",
                    desc: "You can trace any number back to the raw events that produced it. When a stakeholder asks why it is different from last week, you have an answer, not a shrug.",
                  },
                  {
                    term: "Access",
                    desc: "The right people can query it. The wrong people cannot. Enforced at the warehouse, not at the tool layer. Do not rely on manners.",
                  },
                  {
                    term: "Retention",
                    desc: "You know what you have, how long you keep it, and why. Compliance is the floor. Fiduciary responsibility to customers is the ceiling.",
                  },
                ]}
              />
            </>
          ),
        },
        {
          id: "mvp",
          heading: "Minimum viable governance.",
          content: (
            <>
              <p>
                Seed stage. Series A. Fifteen-person product team. You do not
                need a governance committee. You need these four things,
                shipped:
              </p>
              <GuideList
                items={[
                  {
                    term: "A single source of truth, documented",
                    desc: "Pick one warehouse. One dialect. One schema doc. When someone asks where the data lives, there is one honest answer.",
                  },
                  {
                    term: "Ten critical metrics, tested nightly",
                    desc: "Activation. Retention. Revenue. The ten your CEO quotes in the board deck. Automated tests, alerts when they break. Not all metrics need this. These do.",
                  },
                  {
                    term: "Named owners on the top 20 datasets",
                    desc: "Slack handle, email, pager rotation. Anybody can find out who to ask when a number looks wrong.",
                  },
                  {
                    term: "A quarterly data review",
                    desc: "One hour, every quarter. What broke, what is unowned, what has drifted. Treat it like a postmortem for the product of data.",
                  },
                ]}
              />
              <GuideCallout kind="tip" title="The rule of one">
                <p>
                  You do not have to govern everything. You have to govern one
                  dataset fully before you govern the next. One, done right, is
                  worth ten half-governed ones.
                </p>
              </GuideCallout>
            </>
          ),
        },
        {
          id: "flags",
          heading: "Red flags to take seriously.",
          content: (
            <>
              <p>
                Five signals a team is about to learn governance the expensive
                way:
              </p>
              <GuideList
                items={[
                  {
                    term: "Two teams quote different numbers for the same metric",
                    desc: "Not a debate. A symptom. You have two definitions and no arbiter. Fix the definition before fixing anyone's math.",
                  },
                  {
                    term: 'The question "where does this come from" takes more than an hour',
                    desc: "Lineage problem. You are one turnover away from a dataset nobody understands and everybody depends on.",
                  },
                  {
                    term: "AI features query raw production tables directly",
                    desc: "You have no semantic layer. The model will learn whatever is in there, including the noise. This is how hallucinations sound plausible.",
                  },
                  {
                    term: "Access is managed in spreadsheets",
                    desc: "Access drift. You will find out when the wrong person sees the wrong thing. Enforce at the warehouse.",
                  },
                  {
                    term: "Nobody owns the data dictionary",
                    desc: "Definitions decay. A dictionary without an owner is fiction written by the last person who cared.",
                  },
                ]}
              />
            </>
          ),
        },
        {
          id: "ship",
          heading: "How to start, this quarter.",
          content: (
            <>
              <p>
                Do not spin up a governance program. Ship four things in order.
                Each takes about two weeks. None require new headcount.
              </p>
              <GuideList
                items={[
                  {
                    term: "Week 1–2. Pick the dataset",
                    desc: "The one that feeds the most AI features and executive decisions. You will govern it fully before expanding.",
                  },
                  {
                    term: "Week 3–4. Define, test, own",
                    desc: "Write the definition in plain English. Add quality tests. Assign a named owner. Announce it. The announcement is part of the work.",
                  },
                  {
                    term: "Week 5–6. Build the semantic layer",
                    desc: "Expose the dataset as a semantic view. AI features read from the view, not the raw table. You will thank yourself.",
                  },
                  {
                    term: "Week 7–8. Review, publish, repeat",
                    desc: "Write a one-pager: what you governed, what broke, what you would do differently. Pick the next dataset. Go again.",
                  },
                ]}
              />
              <GuidePullQuote attribution="If you remember one thing">
                Governance is a product, not a policy. Ship it the way you ship
                anything else: one clear outcome at a time.
              </GuidePullQuote>
            </>
          ),
        },
      ]}
    />
  );
}
