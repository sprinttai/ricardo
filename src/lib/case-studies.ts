export type CaseStudySlug =
  | "govtech-delivery"
  | "govtech-ai"
  | "cloudbees"
  | "netwitness"
  | "civix";

export interface CaseStudy {
  slug: CaseStudySlug;
  company: string;
  title: string;
  role: string;
  sector: string;
  summary: string;
  /** The headline change, shown as before and after on the homepage. */
  change: { before: string; after: string; label: string };
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "govtech-delivery",
    company: "Confidential GovTech company, via Sprintt",
    title: "Give the Week Back",
    role: "Lead AI Consultant",
    sector: "GovTech",
    summary:
      "Took a company with no shared AI plan to one that uses AI at every step, from the first spreadsheet row to the training guide.",
    change: {
      before: "5 days",
      after: "30 min",
      label: "to write one feature's requirements",
    },
  },
  {
    slug: "govtech-ai",
    company: "Confidential client, via Sprintt",
    title: "Government, Simplified",
    role: "Lead AI Consultant",
    sector: "GovTech",
    summary:
      "Replaced repetitive intake forms with an AI-guided conversation on a platform serving users with disabilities.",
    change: {
      before: "61%",
      after: "91%",
      label: "of intakes completed",
    },
  },
  {
    slug: "cloudbees",
    company: "CloudBees",
    title: "Talk to Your Data",
    role: "Senior Product Operations Manager",
    sector: "DevOps",
    summary:
      "Gave product managers a plain-English way to question eight data sources at once, without filing a data request.",
    change: {
      before: "Days",
      after: "Seconds",
      label: "to answer a customer question",
    },
  },
  {
    slug: "netwitness",
    company: "NetWitness",
    title: "Building a Product Org",
    role: "Lead Product Operations Manager",
    sector: "Cybersecurity",
    summary:
      "Brought an operating model, a customer feedback program, and real usage data to a team running on assumptions.",
    change: {
      before: "22%",
      after: "89%",
      label: "of the product tracked in Pendo",
    },
  },
  {
    slug: "civix",
    company: "Civix",
    title: "Go Elect",
    role: "Senior Product Manager",
    sector: "GovTech",
    summary:
      "Turned one-off election projects, rebuilt for every state, into a single product that is configured instead.",
    change: {
      before: "3 projects",
      after: "1 product",
      label: "serving three states",
    },
  },
];

export function getCaseStudy(slug: CaseStudySlug) {
  return caseStudies.find((c) => c.slug === slug)!;
}

export function getCaseStudyNav(currentSlug: CaseStudySlug) {
  const index = caseStudies.findIndex((c) => c.slug === currentSlug);
  return {
    prev: index > 0 ? caseStudies[index - 1] : null,
    next: index < caseStudies.length - 1 ? caseStudies[index + 1] : null,
  };
}
