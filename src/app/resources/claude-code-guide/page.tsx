import type { Metadata } from "next";
import { GuideLayout } from "@/components/GuideLayout";
import {
  GuideCallout,
  GuideList,
  GuidePullQuote,
  GuideCodeBlock,
} from "@/components/GuideBlocks";
import { getResource } from "@/lib/resources";

const resource = getResource("claude-code-guide")!;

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

export default function ClaudeCodeGuide() {
  return (
    <GuideLayout
      resource={resource}
      lead="Most AI coding tools work on snippets. Highlight code, ask a question, get a suggestion. Claude Code works on context. It reads the project, reasons across files, takes actions, observes the results, and adjusts. Not a chat box. An agent. Here is the complete map of how it thinks and how to get real leverage from it."
      sections={[
        {
          id: "works",
          index: "01",
          eyebrow: "Mental model",
          heading: "How it actually works.",
          content: (
            <>
              <p>
                Most AI tools are completion engines wrapped in a chat UI. Claude Code is closer to a pair programmer. When you open a session, it reads your project structure, understands the relationships between files, and reasons about changes in terms of the whole codebase.
              </p>
              <p>
                Underneath, it is a large language model running as an agent, which means it takes sequences of actions, observes results, and adjusts. It does not just generate code. It reads a file, understands it, edits it, runs the tests, reads the failure, and tries again.
              </p>
              <GuidePullQuote>
                Snippet tools see the function. Agent tools see the system. That distinction is where most of the value lives.
              </GuidePullQuote>
              <p>
                This matters because most bugs are not local problems. They are systemic ones. A tool that can only see the selection you highlighted cannot catch the architectural mistake three layers up. Claude Code can.
              </p>
            </>
          ),
        },
        {
          id: "capabilities",
          index: "02",
          eyebrow: "The surface",
          heading: "Key capabilities.",
          content: (
            <>
              <GuideList
                items={[
                  {
                    term: "Direct file system access",
                    desc: "It reads and writes files. You do not paste code in. Point it at a directory and it navigates.",
                  },
                  {
                    term: "Command execution",
                    desc: "Runs shell commands, installs packages, starts dev servers, and interprets output to inform its next action.",
                  },
                  {
                    term: "Multi-file coherent edits",
                    desc: "Refactor a component, update its tests, adjust every import. One change, propagated correctly across the project.",
                  },
                  {
                    term: "CLAUDE.md awareness",
                    desc: "Reads CLAUDE.md at session start. That is how you give it persistent context about your stack, conventions, and rules.",
                  },
                  {
                    term: "Memory across sessions",
                    desc: "Remembers preferences, feedback, project details. What you teach it once compounds. Over a month, the difference is significant.",
                  },
                  {
                    term: "Plugins and skills",
                    desc: "Extend Claude Code with custom plugins, reusable skills, and agents that encode your team's specific workflows.",
                  },
                ]}
              />
            </>
          ),
        },
        {
          id: "permissions",
          index: "03",
          eyebrow: "Autonomy dial",
          heading: "The permission model.",
          content: (
            <>
              <p>
                Claude Code asks for permission before actions it cannot reverse. File edits, shell commands, network requests, and destructive git operations all go through approval flows. You tune the dial per task.
              </p>
              <GuideList
                items={[
                  {
                    term: "Default mode",
                    desc: "Read operations auto-approved. Writes and shell commands ask for confirmation. Safe for exploration and most day-to-day work.",
                  },
                  {
                    term: "Accept-edits mode",
                    desc: "File edits go through without prompting. Shell still asks. Good for focused implementation sessions where you know the shape and want speed.",
                  },
                  {
                    term: "Bypass mode",
                    desc: "Runs without prompting. Fastest, highest trust required. Reserve for throwaway branches, hobby projects, or environments you can burn.",
                  },
                ]}
              />
              <GuideCallout kind="watch" title="Rule I never break">
                <p>
                  Never let the agent push, force-push, or reset branches on your behalf without explicit confirmation. Local, reversible actions are cheap to approve. Remote, destructive actions earn a review.
                </p>
              </GuideCallout>
            </>
          ),
        },
        {
          id: "leverage",
          index: "04",
          eyebrow: "Getting more, faster",
          heading: "Getting the most out of it.",
          content: (
            <>
              <GuideList
                items={[
                  {
                    term: "Invest in CLAUDE.md",
                    desc: "Every constraint, convention, and preference you encode saves you from explaining it every session. Treat it like onboarding docs for a new teammate.",
                  },
                  {
                    term: "Give feedback explicitly",
                    desc: "\"Do not do X. Do Y instead.\" Teaches it for the rest of the session, and memory can carry it forward. The correction is the investment.",
                  },
                  {
                    term: "Use agents for parallel work",
                    desc: "Spawn subagents for independent tasks. Research, build, and test in parallel instead of sequentially. Cuts wall-clock time dramatically.",
                  },
                  {
                    term: "Scope tight",
                    desc: "Broad requests produce broad output. Break large tasks into focused steps. Say what the acceptance criteria are.",
                  },
                  {
                    term: "Review the diff",
                    desc: "Speed is the trap. Read the change before approving. You are the last line of quality.",
                  },
                ]}
              />
            </>
          ),
        },
        {
          id: "patterns",
          index: "05",
          eyebrow: "Repeatable leverage",
          heading: "Advanced patterns.",
          content: (
            <>
              <p>
                Once the basics are fluent, the tool compounds through plugins, skills, and agents. Three shapes of extension worth building early:
              </p>
              <GuideList
                items={[
                  {
                    term: "Skills for procedure",
                    desc: "Turn repetitive workflows into named commands. /push, /pr, /check. If you do it weekly and it has clear steps, make it a skill.",
                  },
                  {
                    term: "Agents for judgment",
                    desc: "When the task needs a specialist lens (security review, design critique, architecture check), spawn an agent with a focused system prompt.",
                  },
                  {
                    term: "Hooks for guardrails",
                    desc: "Pre-commit checks, post-task validators, reminders. Quiet safety nets that keep the agent from shipping embarrassing things.",
                  },
                ]}
              />
              <GuideCodeBlock
                label="A good shape for a skill"
                code={`---
name: push
description: Stage, commit conventionally, and push
user-invocable: true
---

Steps:
1. Run git status; if nothing changed, exit.
2. Run git diff; summarize into a conventional commit.
3. Confirm the message with the user.
4. Stage, commit, push. Never use --no-verify.`}
              />
            </>
          ),
        },
        {
          id: "not",
          index: "06",
          eyebrow: "The other side",
          heading: "When not to use it.",
          content: (
            <>
              <p>
                Claude Code is a great default. It is not the right tool for every situation. Four cases where I reach for something else:
              </p>
              <GuideList
                items={[
                  {
                    term: "Low-level performance work",
                    desc: "Tight loops, memory layout, custom allocators. The model helps, but the final call belongs to a human who can read the disassembly.",
                  },
                  {
                    term: "Security-critical crypto or auth",
                    desc: "Use Claude Code to scaffold. Have a human expert review line by line. Do not skip that step to save an afternoon.",
                  },
                  {
                    term: "High-stakes destructive operations",
                    desc: "Database migrations on production. Mass renames across ten repos. Do the planning with it. Execute with human approval at each step.",
                  },
                  {
                    term: "Tasks you do not understand",
                    desc: "If you cannot tell whether the output is right, do not ship it. The agent will happily be confidently wrong, and you are the only backstop.",
                  },
                ]}
              />
              <GuidePullQuote attribution="The boring meta-rule">
                Fast does not mean right. Read the code. Test the change. Own the outcome.
              </GuidePullQuote>
            </>
          ),
        },
      ]}
    />
  );
}
