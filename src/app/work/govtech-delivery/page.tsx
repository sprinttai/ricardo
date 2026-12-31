import type { Metadata } from "next";
import { CaseStudyLayout } from "@/components/CaseStudyLayout";

export const metadata: Metadata = {
  title: "Give the Week Back | Ricardo Ramirez",
  description:
    "How Ricardo Ramirez took a GovTech company from no AI plan to AI at every step of delivery: requirements in 30 minutes, prototypes in an hour, 20 hours of testing back each week.",
};

const metrics = [
  {
    value: "5 days",
    label: "Saved on every feature's requirements",
    context:
      "From about 30 minutes of AI-assisted work. The client checked the output and verified 85% of it.",
  },
  {
    value: "1 hour",
    label: "For a prototype, down from 8",
    context:
      "Measured on the designer's first one. An estimated 8 to 12 more hours are saved for the engineers who pick it up.",
  },
  {
    value: "20 hrs",
    label: "Of testing time back each week",
    context:
      "Seen under three weeks after the first test ran. The QA lead expects it to reach a full-time role's worth of work.",
  },
  {
    value: "1,000",
    label: "Raw requirements sorted",
    context:
      "One-word spreadsheet rows, turned into standard epics. The client's estimate: months of effort saved.",
  },
];

const built = [
  {
    name: "Requirements that write their first draft",
    description:
      "A spreadsheet row becomes a requirements document, a person refines it, and it publishes itself as epics and stories in the tools the team already used.",
  },
  {
    name: "Prototypes that are real code",
    description:
      "Designs become front-end code that runs on a laptop like the live product. Engineers start from something that works instead of rebuilding a picture.",
  },
  {
    name: "A morning test queue",
    description:
      "Each day, agents check finished tickets against their acceptance criteria. Weak ones go back to the engineer with the reason. Good ones get test scenarios and automated browser tests.",
  },
  {
    name: "Training guides that keep up",
    description:
      "Every two weeks the product's changes are collected, screenshots are retaken and the training document is republished. It took two working sessions to set up.",
  },
];

const milestones = [
  {
    when: "February 2026",
    what: "We start. There is no shared AI strategy, no guardrails and no agreed tools.",
  },
  {
    when: "March",
    what: "The first working project sorts about 1,000 raw requirements. I compare AI coding agents side by side, so the company picks one on evidence.",
  },
  {
    when: "May",
    what: "Requirements work drops from a week to about half an hour per feature, and the client verifies it. The 90-day engagement is renewed.",
  },
  {
    when: "August",
    what: "The first runnable prototype takes one hour instead of eight.",
  },
  {
    when: "October",
    what: "The QA lead gets a working test and a daily queue running in a single one-hour session. Within three weeks it is saving about 20 hours a week.",
  },
  {
    when: "November",
    what: "The main regression suite is complete, and engineering and QA agree to run their agents as one workflow.",
  },
  {
    when: "December",
    what: "Training guides update themselves. A support agent is next, designed so personal data stays protected.",
  },
];

export default function GovTechDeliveryCaseStudy() {
  return (
    <CaseStudyLayout
      slug="govtech-delivery"
      intro="A GovTech software company knew AI mattered and had no plan for it. In eleven months we put it to work at every step of delivery, from the first spreadsheet row to the training guide, with people approving the work along the way."
      metrics={metrics}
      built={built}
      milestones={milestones}
      problem={
        <>
          <p>
            Requirements arrived as spreadsheets, sometimes a single word per
            row. Turning one feature into something engineers could build took a
            product manager about a week.
          </p>
          <p>
            Every step after that started over. Designers drew screens that
            engineers rebuilt from scratch. Testers read each ticket by hand to
            find out whether it was ready. Training documents had to be brought
            up to date after every round of changes.
          </p>
          <p>
            Most AI plans begin and end with the engineers. This one had to
            cover the whole chain.
          </p>
        </>
      }
      approach={
        <>
          <p>
            I worked one step at a time and sat with the person who owned it. We
            built the workflow around how they already worked, then measured it
            before moving to the next.
          </p>
          <p>
            Each step hands clean work to the one after it. A good requirement
            makes a good prototype, and its approval rules become the test. That
            is why the savings add up instead of moving the queue somewhere
            else.
          </p>
          <p>
            People stay in charge. Nothing is published until someone has read
            it, and each team learns to run its own workflow.
          </p>
        </>
      }
      outcome={
        <>
          <p>
            By the end of the year AI was part of requirements, design, testing
            and training. The 90-day engagement was renewed and ran through
            December, and adoption was described as night and day compared with
            February.
          </p>
          <p>
            In October the CEO compared notes with other chief executives and
            came away saying the company was well ahead of the group.
          </p>
          <p className="text-sm">
            The client&apos;s name is confidential. Time savings are as reported
            by the client&apos;s team in 2026. Those marked as estimates or
            expectations have not been measured yet.
          </p>
        </>
      }
    />
  );
}
