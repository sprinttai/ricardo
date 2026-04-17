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
  title: "NetWitness | Ricardo Ramirez",
  description:
    "How Ricardo Ramirez introduced a product operating model, VoC program, and data-driven decision making to a cybersecurity product org running on assumptions.",
};

const metrics = [
  {
    value: "3x",
    label: "Actionable insights per quarter",
    context:
      "After consolidating feedback from 6 sources into Jira Product Discovery.",
  },
  {
    value: "55%",
    label: "Faster insight-to-prioritization",
    context:
      "Reduced time from customer signal to roadmap decision.",
  },
  {
    value: "42%",
    label: "Fewer post-launch defects",
    context:
      "Following structured release readiness and post-launch review processes.",
  },
  {
    value: "89%",
    label: "Product surface tracked in Pendo",
    context:
      "Up from 22% before telemetry instrumentation was prioritized.",
  },
];

const pillars = [
  {
    name: "Voice of the Customer",
    description:
      "Built the program from scratch, pulling signals from support tickets, sales calls, NPS responses, and direct interviews into a single discovery layer in Jira Product Discovery. For the first time, the team could see trends across all customer touchpoints.",
  },
  {
    name: "Product Telemetry",
    description:
      "Integrated Pendo to instrument real user behavior across the product suite. The team got data on where customers were actually spending time, where they were dropping off, and which features were going unused despite appearing on roadmaps.",
  },
  {
    name: "RICE Prioritization",
    description:
      "Replaced gut-feel roadmap decisions with a structured RICE scoring model backed by VoC data and telemetry. Assumption-driven roadmap items dropped from over 70% to under 15% within two quarters.",
  },
  {
    name: "Release Readiness",
    description:
      "Introduced pre-release checklists and post-launch review rituals that enforced data governance and SDLC tracking benchmarks. Releases went out with defined success criteria, and outcomes were reviewed against them.",
  },
];

export default function NetWitnessCaseStudy() {
  return (
    <main className="min-h-screen bg-background">
      <NavBar />
      <div className="px-6 md:px-8 pt-28 max-w-6xl mx-auto">
        <CaseStudyHero
          index="03"
          year="2023–2025"
          company="NetWitness"
          role="Lead Product Operations Manager"
          tags={["Cybersecurity", "Product Ops", "VoC", "Pendo"]}
          title={
            <>
              Building a
              <br />
              <span className="italic text-muted">Product Org.</span>
            </>
          }
          intro="NetWitness had deep security expertise and no product strategy. I built the operating model, the processes, and the data foundation that changed how the team made decisions."
        />

        <CaseStudySection index="02" heading="The Problem">
          <p>
            NetWitness builds serious security software: NDR, SIEM, SOAR, EDR.
            The people running the product org were serious security experts.
            What they were not was product people, and the gap showed.
          </p>
          <p>
            There was no product strategy. Roadmap decisions were driven by
            assumptions, internal opinions, and whoever spoke the loudest in
            the room. Customer feedback existed in silos across support, sales,
            and account teams but never got synthesized into anything
            actionable. The team was shipping based on instinct, not evidence.
          </p>
          <p>
            The result was a product that was technically capable but
            increasingly misaligned with what customers actually needed.
          </p>
        </CaseStudySection>

        <CaseStudyMetrics items={metrics} />

        <CaseStudySection index="03" heading="The Approach">
          <p>
            I started with the most fundamental problem: the team had no
            shared source of truth for what customers were experiencing.
            Before prioritization could be fixed, feedback had to be
            centralized.
          </p>
          <p>
            I built a Voice of the Customer program that pulled signals from
            every touchpoint, support, sales, NPS, and direct interviews, and
            routed them into Jira Product Discovery. Trends became visible.
            Friction points that had been buried in individual tickets
            emerged as patterns across the customer base.
          </p>
          <p>
            Alongside that, I worked on instrumenting the product with Pendo
            to get behavioral telemetry. What customers said they wanted and
            what they actually used were often different. Having both gave
            us a real picture.
          </p>
          <p>
            With the data infrastructure in place, I introduced RICE scoring
            for prioritization and built out a product strategy that gave the
            team a framework for making decisions instead of relitigating
            every roadmap item from scratch. Release readiness processes and
            SDLC tracking hygiene came next, closing the loop between
            planning and post-launch learning.
          </p>
        </CaseStudySection>

        <CaseStudyPillars items={pillars} index="04" />

        <CaseStudySection index="05" heading="The Outcome">
          <p>
            The product org went from running on assumptions to running on
            data. Decisions were grounded in evidence from real customers,
            backed by behavioral telemetry, and evaluated against defined
            success criteria after launch.
          </p>
          <p>
            More importantly, the operating model I introduced created
            something durable. Not a one-time cleanup, but a repeatable
            system the team could own and improve on, built on tooling and
            rituals that scaled as the org did.
          </p>
        </CaseStudySection>
      </div>

      <CaseStudyNav slug="netwitness" />
      <Footer />
    </main>
  );
}
