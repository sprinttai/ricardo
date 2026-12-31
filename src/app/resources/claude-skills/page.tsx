import type { Metadata } from "next";
import { ResourceLayout } from "@/components/ResourceLayout";

export const metadata: Metadata = {
  title: "Claude Skills Guide | Ricardo Ramirez",
  description:
    "How to build reusable skills that give Claude repeatable, consistent behavior on demand. The SKILL.md format explained.",
};

export default function ClaudeSkillsGuide() {
  return (
    <ResourceLayout
      tag="Claude Code"
      title="Claude Skills Guide"
      subtitle="Turn workflows into slash commands"
      intro="A Claude skill is a packaged workflow instruction that Claude can execute on demand. Instead of re-explaining how you want something done every session, you encode it once in a SKILL.md file and invoke it as a slash command. This guide covers how to build skills that actually work."
      sections={[
        {
          heading: "What a skill is",
          content: (
            <>
              <p>
                Think of a skill as a detailed standard operating procedure that
                Claude follows when invoked. It can include step-by-step
                instructions, decision trees, output formats, quality checks,
                and anything else that defines how a workflow should be
                executed.
              </p>
              <p>
                Once a skill is defined in a plugin and installed, it becomes a
                slash command: /plugin-name:skill-name. Claude reads the
                SKILL.md at invocation time and follows it as the authoritative
                instruction set for that workflow.
              </p>
            </>
          ),
        },
        {
          heading: "SKILL.md format",
          content: (
            <>
              <p>
                Every skill starts with a frontmatter block, followed by the
                skill body.
              </p>
              <div className="bg-surface border-border mt-3 overflow-x-auto rounded-lg border p-5">
                <pre className="text-foreground font-mono text-sm leading-relaxed">{`---
name: my-skill
user-invocable: true
description: "What this skill does and when to use it"
---

## Step 1: Do this first
Instructions for step 1.

## Step 2: Then this
Instructions for step 2.

## Step 3: Finish with this
Final step instructions.`}</pre>
              </div>
              <div className="mt-4 space-y-3">
                {[
                  {
                    field: "name",
                    desc: "The skill identifier. Combined with the plugin name to form the slash command: /plugin:name.",
                  },
                  {
                    field: "user-invocable",
                    desc: "Set to true to register this skill as a slash command users can invoke directly. Required for /slash-command access.",
                  },
                  {
                    field: "description",
                    desc: "What the skill does. Claude uses this to decide when to proactively suggest or use the skill. Be specific about triggers.",
                  },
                ].map((item) => (
                  <div
                    key={item.field}
                    className="border-border border-b pb-4 last:border-0"
                  >
                    <p className="text-foreground mb-1 font-mono text-sm font-medium">
                      {item.field}
                    </p>
                    <p className="text-base">{item.desc}</p>
                  </div>
                ))}
              </div>
            </>
          ),
        },
        {
          heading: "Writing good skill bodies",
          content: (
            <>
              <p>
                The skill body is where most people underinvest. Vague
                instructions produce vague behavior. The best skills are written
                like instructions for a smart person who has never done this
                task before.
              </p>
              <div className="mt-2 space-y-4">
                {[
                  {
                    title: "Be explicit about sequence",
                    desc: "Use numbered steps. Claude follows them in order. If the order matters, make it obvious. If a step depends on a previous one, say so.",
                  },
                  {
                    title: "Define done",
                    desc: "Include a completion criteria section. What does a successful execution look like? What should be verified before the skill is considered complete?",
                  },
                  {
                    title: "Handle edge cases",
                    desc: "What should happen if a file does not exist? If a command fails? If input is ambiguous? Skills that handle edge cases gracefully feel reliable. Skills that do not feel broken.",
                  },
                  {
                    title: "Include quality checks",
                    desc: "Add explicit checks at the end: review for common mistakes, validate output format, confirm nothing was skipped. Claude will follow these if you include them.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="border-border border-b pb-4 last:border-0"
                  >
                    <p className="text-foreground mb-1 font-medium">
                      {item.title}
                    </p>
                    <p className="text-base">{item.desc}</p>
                  </div>
                ))}
              </div>
            </>
          ),
        },
        {
          heading: "Practical examples",
          content: (
            <>
              <p>These are skill types that deliver immediate value:</p>
              <div className="mt-2 space-y-3">
                {[
                  {
                    name: "push",
                    desc: "Stage, commit with conventional commit format, run quality checks, and push to the current branch. Ensures nothing gets committed with secrets, debug logs, or unreviewed changes.",
                  },
                  {
                    name: "pr",
                    desc: "Generate a pull request with a structured description based on the diff. Summarizes what changed, why, and what to test.",
                  },
                  {
                    name: "component",
                    desc: "Scaffold a new UI component following the project's conventions. Includes the component file, a test file, and an export update.",
                  },
                  {
                    name: "review",
                    desc: "Review staged changes for common issues before commit: security vulnerabilities, missing error handling, console.logs, and code style.",
                  },
                ].map((item) => (
                  <div key={item.name} className="flex gap-4">
                    <span className="text-foreground mt-0.5 w-24 shrink-0 font-mono text-sm font-medium">
                      {item.name}
                    </span>
                    <p className="text-base">{item.desc}</p>
                  </div>
                ))}
              </div>
            </>
          ),
        },
      ]}
    />
  );
}
