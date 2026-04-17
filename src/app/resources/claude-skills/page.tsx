import type { Metadata } from "next";
import { GuideLayout } from "@/components/GuideLayout";
import {
  GuideCallout,
  GuideList,
  GuideCodeBlock,
  GuidePullQuote,
} from "@/components/GuideBlocks";
import { getResource } from "@/lib/resources";

const resource = getResource("claude-skills")!;

export const metadata: Metadata = {
  title: `${resource.title} | Ricardo Ramirez`,
  description: resource.description,
  openGraph: {
    title: resource.title,
    description: resource.description,
    type: "article",
    authors: ["Ricardo Ramirez"],
  },
  twitter: {
    card: "summary_large_image",
    title: resource.title,
    description: resource.description,
  },
};

export default function ClaudeSkillsGuide() {
  return (
    <GuideLayout
      resource={resource}
      lead="Skills are how you give Claude Code repeatable, consistent behavior on demand. A skill is a named procedure the tool can invoke with a slash command. If you do something weekly and it has a clear shape, it should be a skill."
      sections={[
        {
          id: "what",
          index: "01",
          eyebrow: "The definition",
          heading: "What a skill is.",
          content: (
            <>
              <p>
                A skill is a markdown file, SKILL.md, with frontmatter that describes the skill and a body that describes the procedure. When marked user-invocable, it becomes a slash command in Claude Code. Typing <code>/push</code> invokes the push skill. That is it.
              </p>
              <GuidePullQuote>
                Skills are procedures. Agents are judgment. Use the right tool.
              </GuidePullQuote>
              <p>
                Skills are the mechanism you reach for when the steps are knowable up front. The agent does not need to think hard, it needs to remember to do A, then B, then C, consistently.
              </p>
            </>
          ),
        },
        {
          id: "format",
          index: "02",
          eyebrow: "The anatomy",
          heading: "SKILL.md explained.",
          content: (
            <>
              <GuideCodeBlock
                label="skills/push/SKILL.md"
                code={`---
name: push
description: Stage, commit with conventional commit format, and push safely.
user-invocable: true
---

## When to use
Use when the user asks to push changes, commit, or save work.

## Steps
1. Run \`git status\`. If there are no changes, exit with a message.
2. Run \`git diff\` on staged and unstaged changes. Summarize the diff.
3. Draft a conventional commit message. Confirm it with the user.
4. Stage the appropriate files. Never use \`git add -A\` if .env files are present.
5. Commit with the confirmed message. Never pass --no-verify.
6. Push to the current branch. Do not force push.

## Non-goals
- Do not push to main or master without explicit confirmation.
- Do not rebase or reset.`}
              />
              <GuideCallout kind="key" title="The three fields that matter">
                <p>
                  <strong>name</strong> is the slash command. <strong>description</strong> is what Claude reads when deciding to invoke. <strong>user-invocable: true</strong> is the difference between a docs file and a working command.
                </p>
              </GuideCallout>
            </>
          ),
        },
        {
          id: "build",
          index: "03",
          eyebrow: "High-leverage first moves",
          heading: "Skills worth building first.",
          content: (
            <>
              <p>
                Do not build a kitchen sink. Build the handful of skills that cover the work you actually do every week.
              </p>
              <GuideList
                items={[
                  {
                    term: "/push",
                    desc: "Stage, commit, push, with guardrails. The one skill that pays for itself the most.",
                  },
                  {
                    term: "/pr",
                    desc: "Generate a PR from the current branch with a structured body. Summary, why, test plan.",
                  },
                  {
                    term: "/check",
                    desc: "Run lint, typecheck, and tests. Summarize failures. Offer to fix simple ones.",
                  },
                  {
                    term: "/new-feature",
                    desc: "Create a feature branch from latest main with a conventional name. Saves five seconds and one typo.",
                  },
                  {
                    term: "/component",
                    desc: "Scaffold a component file that follows your conventions. Named export, right directory, test stub.",
                  },
                ]}
              />
            </>
          ),
        },
        {
          id: "vs",
          index: "04",
          eyebrow: "Decision guide",
          heading: "Skill or agent?",
          content: (
            <>
              <p>
                A common trap is building a skill where you actually needed an agent, or vice versa. The rule of thumb:
              </p>
              <GuideList
                items={[
                  {
                    term: "Use a skill when the steps are clear",
                    desc: "The procedure is knowable up front. Consistency matters more than creativity. /push, /pr, /check.",
                  },
                  {
                    term: "Use an agent when judgment is needed",
                    desc: "The work requires a specialist lens. Security review. Design critique. Architecture assessment. A system prompt shapes how it thinks, not what steps it runs.",
                  },
                  {
                    term: "Compose them",
                    desc: "A /check skill can call an @security agent. Skills are the mechanics. Agents are the brains. They work best together.",
                  },
                ]}
              />
            </>
          ),
        },
        {
          id: "scope",
          index: "05",
          eyebrow: "What makes a skill good",
          heading: "Keep it tight.",
          content: (
            <>
              <p>
                The best skills have the same shape. One job. Clear guardrails. Refuses to go out of scope. Four principles:
              </p>
              <GuideList
                items={[
                  {
                    term: "One outcome",
                    desc: "A skill does one thing. If it is branching into three modes, it is actually three skills.",
                  },
                  {
                    term: "Explicit non-goals",
                    desc: "List what the skill does not do. Prevents scope creep and subtle misuse.",
                  },
                  {
                    term: "Confirm before destructive actions",
                    desc: "Anything that rewrites history, pushes remote, or drops data gets a confirmation step. Always.",
                  },
                  {
                    term: "Fail loudly",
                    desc: "If a precondition is not met, stop and say why. Do not guess. Guessing is how skills become footguns.",
                  },
                ]}
              />
              <GuidePullQuote attribution="Design principle I borrow from good CLIs">
                Do one thing well. Say what you are about to do. Let me say no.
              </GuidePullQuote>
            </>
          ),
        },
        {
          id: "distribute",
          index: "06",
          eyebrow: "Sharing",
          heading: "Distribution via plugins.",
          content: (
            <>
              <p>
                A single skill lives in <code>.claude/skills/</code> inside a project. To share skills across projects or teams, bundle them in a plugin and install the plugin.
              </p>
              <GuideCodeBlock
                label="team-skills/"
                code={`team-skills/
├── plugin.json
└── skills/
    ├── push/SKILL.md
    ├── pr/SKILL.md
    ├── check/SKILL.md
    └── component/SKILL.md`}
              />
              <p>
                One skill plugin per team, kept on GitHub, installed by every engineer. Everyone gets the same slash commands, the same guardrails, the same voice.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
