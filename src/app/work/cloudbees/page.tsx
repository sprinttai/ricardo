import type { Metadata } from "next";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { CaseStudyHero } from "@/components/CaseStudyHero";
import { CaseStudyNav } from "@/components/CaseStudyNav";
import {
  CaseStudyMetrics,
  CaseStudyPillars,
  CaseStudySection,
} from "@/components/CaseStudyBlocks";

export const metadata: Metadata = {
  title: "CloudBees Unify | Ricardo Ramirez",
  description:
    "How Ricardo Ramirez partnered with Data Science to give product managers a natural language interface to their data, eliminating fragmented tooling and manual synthesis.",
};

const metrics = [
  {
    value: "75%",
    label: "Less time on data synthesis",
    context:
      "PMs reclaimed hours previously spent manually pulling and reconciling data across tools.",
  },
  {
    value: "8",
    label: "Data sources unified",
    context:
      "Support tickets, telemetry, CRM, feedback, and more consolidated into one semantic layer.",
  },
  {
    value: "92%",
    label: "Agent response efficacy",
    context:
      "Validated accuracy rate across query types, sufficient for trusted decision-making.",
  },
  {
    value: "4 hrs",
    label: "Saved per PM per week",
    context:
      "Average time reclaimed through natural language queries vs. manual reporting workflows.",
  },
];

const pillars = [
  {
    name: "Semantic Views in Snowflake",
    description:
      "Worked with Data Science to design semantic views that mapped disparate data sources into a unified, queryable layer. The schema was built around how PMs actually think about their products, not how data engineers think about tables.",
  },
  {
    name: "Natural Language Interface",
    description:
      "Leveraged Snowflake Intelligence to expose the semantic layer through a conversational interface. PMs could ask business questions in plain English and receive structured, sourced answers without writing a single query.",
  },
  {
    name: "Cross-Source Synthesis",
    description:
      "A single query could now pull from support tickets, product telemetry, customer feedback, and CRM data simultaneously. Answers were synthesized across all sources, removing the need to manually stitch exports from five tools.",
  },
  {
    name: "Segmented Customer Insights",
    description:
      "PMs could filter by business-relevant dimensions like ARR tier, customer segment, or product line. Questions like which features are top-requested by customers over $1M ARR went from a multi-day effort to a seconds-long query.",
  },
];

export default function CloudBeesCaseStudy() {
  return (
    <main className="min-h-screen bg-background">
      <NavBar />
      <div className="px-6 md:px-8 pt-28 max-w-6xl mx-auto">
        <CaseStudyHero
          index="02"
          year="2025"
          company="CloudBees"
          role="Senior Product Operations Manager"
          tags={["DevOps", "B2B SaaS", "LLM", "Snowflake"]}
          title={
            <>
              Talk to
              <br />
              <span className="italic text-muted">Your Data.</span>
            </>
          }
          intro="Product managers at CloudBees were drowning in fragmented data. I partnered with Data Science to give them a natural language interface to everything, so the answer to any product question was a sentence away."
        />

        <CaseStudyMetrics items={metrics} />

        <CaseStudySection index="02" heading="The Problem">
          <p>
            Product managers on Unify were making decisions with incomplete
            information. Not because the data did not exist, but because it
            was spread across too many places. Support tickets in one tool.
            Product telemetry in another. Customer feedback somewhere else.
            CRM data in a completely separate system.
          </p>
          <p>
            Getting a complete picture required pulling exports, building
            spreadsheets, and spending hours reconciling data that should have
            been answering questions, not creating more work. By the time the
            analysis was done, it was already stale.
          </p>
          <p>
            The result was product decisions that relied more on instinct and
            recency bias than on the actual signal sitting in the data.
          </p>
        </CaseStudySection>

        <CaseStudySection index="03" heading="The Approach">
          <p>
            The real problem was not the data. It was the interface. The data
            existed, it just lived in a shape that required engineering skills
            to access and hours to interpret. My goal was to change that
            interface entirely.
          </p>
          <p>
            I partnered with Data Science to build semantic views in Snowflake,
            mapping all the relevant data sources into a unified layer
            organized around product and business concepts rather than raw
            table schemas. That foundation made the next step possible.
          </p>
          <p>
            We exposed that layer through Snowflake Intelligence, giving PMs a
            natural language query interface directly over their data. Instead
            of filing a data request or building a dashboard, a PM could ask:
            what are the top customer requests this past quarter from
            customers with over $1M ARR, and get a structured, sourced answer
            in seconds.
          </p>
          <p>
            The system was validated for efficacy before rollout. Responses
            had to be accurate and consistent enough to trust, not just
            impressive demos. We got there.
          </p>
        </CaseStudySection>

        <CaseStudyPillars items={pillars} index="04" />

        <CaseStudySection index="05" heading="The Outcome">
          <p>
            Product managers on Unify went from spending hours on data
            assembly to getting answers in seconds. The quality of insight
            improved because data was now synthesized across all sources, not
            cherry-picked from whichever tool was easiest to access.
          </p>
          <p>
            More than a time savings, it changed the nature of the questions
            PMs were asking. When the friction of getting data disappears,
            the questions get sharper. That shift from reactive reporting to
            proactive querying is where the real product value showed up.
          </p>
        </CaseStudySection>
      </div>

      <CaseStudyNav slug="cloudbees" />
      <Footer />
    </main>
  );
}
