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
  title: "Go Elect | Ricardo Ramirez",
  description:
    "How Ricardo Ramirez reshaped a collection of state-specific election projects into a scalable, multi-state product at Civix.",
};

const metrics = [
  {
    value: "3",
    label: "States on one codebase",
    context:
      "Launched from a single platform where each previously required its own project.",
  },
  {
    value: "85%",
    label: "Faster state onboarding",
    context:
      "Feature flag configuration replaced full custom builds for every new state.",
  },
  {
    value: "70%",
    label: "Less dev time per state",
    context:
      "Shared architecture eliminated redundant development work across deployments.",
  },
  {
    value: "60%",
    label: "Fewer support escalations",
    context:
      "Consistent product behavior across states reduced state-specific issues significantly.",
  },
];

const modules = [
  {
    name: "Election Management",
    description:
      "Simplified the full range of election processes, giving officials a single system to manage everything from polling station setup to voting day operations and post-election reporting.",
  },
  {
    name: "Intelligent Voter Information System",
    description:
      "Empowered election officials to accumulate, report, and securely share election results in real time, replacing fragmented, manual reporting workflows.",
  },
  {
    name: "Results Reporting",
    description:
      "Gave officials a reliable, auditable way to publish accurate results as they came in, with security and compliance built into the data pipeline.",
  },
  {
    name: "Voter Registration",
    description:
      "Supported the full registration lifecycle with analytical functions, absentee ballot management, and personal voter portals that put citizens in control of their own data.",
  },
];

export default function CivixCaseStudy() {
  return (
    <main className="min-h-screen bg-background">
      <NavBar />
      <div className="px-6 md:px-8 pt-28 max-w-6xl mx-auto">
        <CaseStudyHero
          index="04"
          year="2021–2023"
          company="Civix"
          role="Senior Product Manager"
          tags={["GovTech", "B2G SaaS", "Platform", "Multi-tenant"]}
          title={
            <>
              Go
              <br />
              <span className="italic text-muted">Elect.</span>
            </>
          }
          intro="Turning a fragmented collection of state-specific election projects into a single, scalable product built to serve multiple states at once."
        />

        <CaseStudyMetrics items={metrics} />

        <CaseStudySection index="02" heading="The Problem">
          <p>
            Civix had election work across multiple states. The problem was
            that each state was essentially its own project. There was no
            shared foundation, no common architecture, and no way to ship an
            improvement to one state without doing the work again for the
            next.
          </p>
          <p>
            The ask was clear but hard to execute: take what existed,
            understand what each state actually needed, and find a product
            path forward that scaled. Not a rebuild for its own sake, but a
            real product that could grow a portfolio of clients without
            growing a portfolio of one-off codebases.
          </p>
        </CaseStudySection>

        <CaseStudySection index="03" heading="The Approach">
          <p>
            I started with requirements, not assumptions. I worked directly
            with each state to understand what they were doing, what they
            needed, and where the real differences were versus what just
            looked different on the surface.
          </p>
          <p>
            That cross-state analysis revealed a clear pattern: the core
            processes were consistent. The variation was in configuration,
            not capability. That insight drove the architecture: a
            microservice-based platform with feature flags, where states
            could get the full Go Elect suite or a scoped subset depending on
            their needs.
          </p>
          <p>
            From there I built the roadmap for Go Elect from the ground up,
            prioritizing the four core modules that covered the full election
            lifecycle. Each module was designed to stand alone or work as
            part of the broader portfolio.
          </p>
        </CaseStudySection>

        <CaseStudyPillars
          items={modules}
          heading="The Product"
          index="04"
        />

        <CaseStudySection index="05" heading="The Outcome">
          <p>
            Go Elect became the first true election product at Civix built to
            serve multiple states from a single codebase. The modular
            architecture meant a new state could be onboarded through
            configuration, not custom development.
          </p>
          <p>
            What started as a collection of siloed state projects became a
            scalable product line, giving Civix a real competitive foundation
            in the government elections space.
          </p>
        </CaseStudySection>
      </div>

      <CaseStudyNav slug="civix" />
      <Footer />
    </main>
  );
}
