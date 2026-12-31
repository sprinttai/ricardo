import type { CaseStudySlug } from "@/lib/case-studies";

interface Slide {
  slug: CaseStudySlug;
  title: string;
  /** One-word label for the narrow mobile thumbnails. */
  short: string;
  bullets: string[];
  page: number;
}

/** Invented strategy slides. Vague on purpose: each one ships into a working demo. */
export const slides: Slide[] = [
  {
    slug: "govtech-delivery",
    title: "Embrace an AI-first mindset",
    short: "Build",
    bullets: [
      "Unlock efficiencies at scale",
      "Empower cross-functional teams",
      "Form a committee",
    ],
    page: 9,
  },
  {
    slug: "govtech-ai",
    title: "Modernize the intake experience",
    short: "Intake",
    bullets: [
      "Leverage AI to reduce friction",
      "Improve accessibility alignment",
      "Drive completion uplift",
    ],
    page: 14,
  },
  {
    slug: "cloudbees",
    title: "Become a data-driven organization",
    short: "Data",
    bullets: [
      "Break down data silos",
      "Democratize insights",
      "Single source of truth (TBD)",
    ],
    page: 22,
  },
  {
    slug: "netwitness",
    title: "Align on what matters most",
    short: "Plan",
    bullets: [
      "Listen to the customer",
      "Focus on high-impact work",
      "Socialize the framework",
    ],
    page: 31,
  },
  {
    slug: "civix",
    title: "Build a scalable platform",
    short: "Flags",
    bullets: [
      "Unify the offering",
      "Maximize reuse",
      "Phase 2: define phase 3",
    ],
    page: 45,
  },
];

export const deckLength = 48;
