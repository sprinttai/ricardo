export interface Resource {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  featured: boolean;
  readingTime: number;
  published: string;
  updated?: string;
  takeaways: string[];
  related: string[];
}

export const resources: Resource[] = [
  {
    slug: "product-builder",
    title: "The Product Builder",
    subtitle: "A new role, for a world where building is not the constraint.",
    description:
      "The PM title was invented for a world that no longer exists. AI moved the constraint from building to judgment. Here is the role taking its place, and how to become it.",
    tag: "Role Guide",
    featured: true,
    readingTime: 8,
    published: "2026-04-17",
    takeaways: [
      "Building is no longer the constraint. Judgment is.",
      "A Product Builder ships the first version, then leads the team that hardens it.",
      "Range wins. Depth-only loses.",
      "Outcomes, not outputs. Accountability is the signature behavior.",
    ],
    related: ["prompt-guide", "claude-code-getting-started", "data-governance"],
  },
  {
    slug: "prompt-guide",
    title: "The PM Prompt Guide",
    subtitle: "Prompts are briefs, not questions.",
    description:
      "A practical guide to getting sharp, reliable output from AI. Templates for PM work, the four elements of a good prompt, and the mistakes that keep people stuck.",
    tag: "AI Skills",
    featured: false,
    readingTime: 7,
    published: "2026-03-12",
    takeaways: [
      "Shift from questions to briefs. Context, constraints, format.",
      "Every good prompt has four parts: role, context, task, output format.",
      "Iterate. AI is a conversation, not a vending machine.",
      "Constraints are instructions, not restrictions.",
    ],
    related: [
      "product-builder",
      "claude-code-getting-started",
      "data-governance",
    ],
  },
  {
    slug: "data-governance",
    title: "Data Governance for AI Teams",
    subtitle: "Build trust before you build product.",
    description:
      "In an AI-native stack, bad data becomes authoritative-sounding nonsense. A practical governance framework for teams that cannot afford to ship on guesses.",
    tag: "Strategy",
    featured: false,
    readingTime: 9,
    published: "2026-02-28",
    takeaways: [
      "Bad data now produces confident wrong answers, not obvious errors.",
      "Ownership, lineage, quality, access, retention. Five pillars.",
      "Start small. Pick one dataset, govern it fully, expand.",
      "Governance is a product, not a policy. Treat it that way.",
    ],
    related: ["product-builder", "prompt-guide", "claude-code-guide"],
  },
  {
    slug: "claude-code-getting-started",
    title: "Your First Project in Claude Code",
    subtitle: "Zero to shipping in one session.",
    description:
      "A hands-on first session. What to set up, what to say, and how to work with Claude Code like a collaborator instead of a code generator.",
    tag: "Claude Code",
    featured: false,
    readingTime: 8,
    published: "2026-03-01",
    takeaways: [
      "Context first, tasks second. CLAUDE.md is your most important file.",
      "Work conversationally. Review diffs. Push back when wrong.",
      "Use ! to run shell commands inline. Use the review loop.",
      "By hour two, you should have shipped something real.",
    ],
    related: ["claude-code-guide", "claude-plugins", "product-builder"],
  },
  {
    slug: "claude-code-guide",
    title: "Claude Code: The Full Picture",
    subtitle: "Not a chat box. An agent.",
    description:
      "A complete map of Claude Code: how it thinks, what it can do, the permission model, plugins, skills, memory, and the patterns that get the most out of every session.",
    tag: "Claude Code",
    featured: false,
    readingTime: 12,
    published: "2026-03-20",
    takeaways: [
      "Claude Code operates on context, not snippets. Whole-codebase reasoning.",
      "CLAUDE.md + memory compound across sessions.",
      "Permission modes trade autonomy for safety. Pick per task.",
      "Plugins and skills turn workflows into repeatable commands.",
    ],
    related: ["claude-code-getting-started", "claude-plugins", "claude-skills"],
  },
  {
    slug: "claude-plugins",
    title: "Building Claude Plugins",
    subtitle: "Conventions over configuration.",
    description:
      "Plugins are just directories with conventions. This is the manifest, the structure, and the things that trip people up when auto-discovery should be handling it for them.",
    tag: "Claude Code",
    featured: false,
    readingTime: 6,
    published: "2026-04-02",
    takeaways: [
      "Skills, agents, and hooks live at the plugin root.",
      "plugin.json is minimal. Do not declare what auto-discovery finds.",
      "Distribute by GitHub. Updates require cache clears.",
      "Agents and skills are namespaced by plugin name.",
    ],
    related: [
      "claude-skills",
      "claude-code-guide",
      "claude-code-getting-started",
    ],
  },
  {
    slug: "claude-skills",
    title: "Claude Skills Guide",
    subtitle: "Turn repeatable workflows into named commands.",
    description:
      "Skills are how you give Claude repeatable, consistent behavior on demand. A look at SKILL.md, the skills worth building first, and how skills differ from agents.",
    tag: "Claude Code",
    featured: false,
    readingTime: 7,
    published: "2026-04-08",
    takeaways: [
      "SKILL.md defines behavior. user-invocable: true makes it a /command.",
      "Good skills are scoped tight. One job, one outcome.",
      "Skills stack for consistency across sessions.",
      "Use skills for procedure. Use agents for judgment.",
    ],
    related: [
      "claude-plugins",
      "claude-code-guide",
      "claude-code-getting-started",
    ],
  },
];

export function getResource(slug: string): Resource | undefined {
  return resources.find((r) => r.slug === slug);
}

export function getRelated(slug: string): Resource[] {
  const r = getResource(slug);
  if (!r) return [];
  return r.related
    .map((s) => getResource(s))
    .filter((x): x is Resource => Boolean(x));
}

export function formatPublished(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
