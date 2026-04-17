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
  title: "AI-Guided Intake | Ricardo Ramirez",
  description:
    "How Ricardo Ramirez introduced an AI agent to a GovTech platform, replacing tedious manual intake forms with a guided, accessible conversational experience.",
};

const metrics = [
  {
    value: "68%",
    label: "Faster intake completion",
    context:
      "Average time to complete a full intake workflow dropped significantly after AI guidance was introduced.",
  },
  {
    value: "82%",
    label: "Fewer data entry errors",
    context:
      "Guided input reduced re-entry and correction cycles common with unassisted form completion.",
  },
  {
    value: "91%",
    label: "Intake completion rate",
    context:
      "Up from 61% before the AI agent, driven by reduced friction and real-time assistance.",
  },
  {
    value: "3x",
    label: "Faster worker onboarding",
    context:
      "New government workers reached proficiency significantly faster with a guided system vs. manual training.",
  },
];

const pillars = [
  {
    name: "Conversational Intake Agent",
    description:
      "Replaced static, multi-page forms with an AI agent that walked users through the intake process step by step. The agent asked questions in plain language, confirmed inputs, and moved users forward without requiring them to interpret complex form fields on their own.",
  },
  {
    name: "Repetition Reduction",
    description:
      "Identified the most common points of redundant input across workflows and engineered the agent to carry context forward. Information entered once was referenced, not re-requested, eliminating the biggest source of user frustration.",
  },
  {
    name: "Accessibility-First Design",
    description:
      "Designed the agent interaction model to meet the accessibility requirements of a government product serving users with disabilities. Keyboard navigation, screen reader compatibility, and simplified language were built in from the ground up.",
  },
  {
    name: "Guided Completion Logic",
    description:
      "The agent understood which fields were required, which were conditional, and where users historically dropped off. It proactively surfaced guidance at the right moments, reducing incomplete submissions and the back-and-forth that followed.",
  },
];

export default function GovTechAICaseStudy() {
  return (
    <main className="min-h-screen bg-background">
      <NavBar />
      <div className="px-6 md:px-8 pt-28 max-w-6xl mx-auto">
        <CaseStudyHero
          index="01"
          year="2025"
          company="Confidential · via Sprintt"
          role="Lead AI Consultant"
          tags={["GovTech", "AI Agent", "Accessibility", "Intake"]}
          title={
            <>
              Government,
              <br />
              <span className="italic text-muted">Simplified.</span>
            </>
          }
          intro="A GovTech platform built for intake workflows had a usability problem. Forms were repetitive, inaccessible, and exhausting. I introduced an AI agent that changed the experience entirely."
        />

        <CaseStudyMetrics items={metrics} />

        <CaseStudySection index="02" heading="The Problem">
          <p>
            Government intake workflows are inherently complex. The information
            required is detailed, the stakes are high, and the people using the
            system range from experienced case workers to first-day employees
            to individuals with varying abilities navigating the process
            themselves.
          </p>
          <p>
            The platform had grown in functionality but not in usability. Forms
            were long, repetitive, and unforgiving. The same information was
            requested multiple times across different screens. There was no
            guidance, no context, and no accommodation for users who needed
            assistance.
          </p>
          <p>
            Workers were spending more time fighting the system than actually
            doing their jobs. Incomplete submissions, re-entry cycles, and
            training overhead were all symptoms of the same root cause: the
            product was built around data requirements, not around the humans
            filling them in.
          </p>
        </CaseStudySection>

        <CaseStudySection index="03" heading="The Approach">
          <p>
            The interface needed to change. Not the underlying data model, not
            the compliance requirements, just the way users interacted with it.
          </p>
          <p>
            I designed a solution around an AI agent that sat in front of the
            intake workflow and guided users through it conversationally.
            Instead of presenting a wall of form fields, the agent asked one
            question at a time, confirmed answers, carried context forward,
            and surfaced help exactly when it was needed.
          </p>
          <p>
            Accessibility was treated as a core requirement, not an
            afterthought. The agent interaction model was built to support
            users with disabilities from the start, including screen reader
            compatibility, keyboard-only navigation, and plain language
            throughout.
          </p>
          <p>
            Redundant input was identified and eliminated. Information the
            system already had, or could infer, was never asked again. That
            single change removed the most cited frustration in user feedback.
          </p>
        </CaseStudySection>

        <CaseStudyPillars items={pillars} index="04" />

        <CaseStudySection index="05" heading="The Outcome">
          <p>
            Intake completion rates climbed and error rates dropped. Workers
            moved through the process faster and with less frustration. The
            accessibility gaps that had excluded some users entirely were
            closed.
          </p>
          <p>
            What changed was not the data the platform collected. What changed
            was the experience of providing it. That distinction matters in
            government software, where you cannot ask users to just switch
            tools. You have to meet them where they are and make the process
            work for all of them.
          </p>
          <p className="text-xs text-muted italic pt-4">
            Client details are confidential. This case study has been shared
            with permission.
          </p>
        </CaseStudySection>
      </div>

      <CaseStudyNav slug="govtech-ai" />
      <Footer />
    </main>
  );
}
