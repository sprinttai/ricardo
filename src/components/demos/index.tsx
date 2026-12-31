import type { CaseStudySlug } from "@/lib/case-studies";
import { AskDemo } from "./AskDemo";
import { FlagsDemo } from "./FlagsDemo";
import { IntakeDemo } from "./IntakeDemo";
import { PipelineDemo } from "./PipelineDemo";
import { PrioritizeDemo } from "./PrioritizeDemo";

const demos: Record<CaseStudySlug, React.ComponentType> = {
  "govtech-delivery": PipelineDemo,
  "govtech-ai": IntakeDemo,
  cloudbees: AskDemo,
  netwitness: PrioritizeDemo,
  civix: FlagsDemo,
};

export function Demo({ slug }: { slug: CaseStudySlug }) {
  const Component = demos[slug];
  return <Component />;
}
