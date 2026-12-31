import type { CaseStudySlug } from "./case-studies";

export interface Role {
  company: string;
  role: string;
  years: string;
  /** Place on the scale, December 2014 to December 2026. */
  bar: string;
  /** Case studies from this role. The first one supplies the figure. */
  studies: CaseStudySlug[];
  /** Used when the role has no case study. */
  result?: { value: string; label: string };
}

export const scale = [
  { year: "2015", at: "left-[0.7%]" },
  { year: "2018", at: "left-[25.5%]" },
  { year: "2021", at: "left-[50.3%]" },
  { year: "2024", at: "left-[75.2%]" },
];

/** Newest first. Full descriptions live in `experience.ts`. */
export const career: Role[] = [
  {
    company: "Sprintt",
    role: "Founder and Lead AI Consultant",
    years: "2025 to now",
    bar: "left-[83.4%] w-[16.6%]",
    studies: ["govtech-delivery", "govtech-ai"],
  },
  {
    company: "CloudBees",
    role: "Senior Product Operations Manager",
    years: "2025",
    bar: "left-[87.6%] w-[3.8%]",
    studies: ["cloudbees"],
  },
  {
    company: "NetWitness",
    role: "Lead Product Operations Manager",
    years: "2023 to 2025",
    bar: "left-[73.8%] w-[13.1%]",
    studies: ["netwitness"],
  },
  {
    company: "Civix",
    role: "Senior Product Manager",
    years: "2021 to 2023",
    bar: "left-[56.6%] w-[17.9%]",
    studies: ["civix"],
  },
  {
    company: "Paul Consulting Group",
    role: "Product Owner",
    years: "2019 to 2021",
    bar: "left-[40%] w-[17.2%]",
    studies: [],
    result: {
      value: "15% less fuel",
      label: "used by a distributor, with better routes",
    },
  },
  {
    company: "Reef Marketing Group",
    role: "Founder and Senior Product Manager",
    years: "2014 to 2019",
    bar: "left-0 w-[40%]",
    studies: [],
    result: {
      value: "My first company",
      label: "product and marketing for local businesses",
    },
  },
];
