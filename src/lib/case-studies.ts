export const caseStudies = [
  {
    slug: "govtech-ai",
    company: "Confidential Client",
    title: "Government, Simplified",
  },
  {
    slug: "cloudbees",
    company: "CloudBees",
    title: "Talk to Your Data",
  },
  {
    slug: "netwitness",
    company: "NetWitness",
    title: "Building a Product Org",
  },
  {
    slug: "civix",
    company: "Civix",
    title: "Go Elect",
  },
];

export function getCaseStudyNav(currentSlug: string) {
  const index = caseStudies.findIndex((c) => c.slug === currentSlug);
  return {
    prev: index > 0 ? caseStudies[index - 1] : null,
    next: index < caseStudies.length - 1 ? caseStudies[index + 1] : null,
  };
}
