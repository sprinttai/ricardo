import type { Metadata } from "next";
import { ResourceLayout } from "@/components/ResourceLayout";

export const metadata: Metadata = {
  title: "Claude Code: The Full Picture | Ricardo Ramirez",
  description:
    "A complete breakdown of Claude Code: what it is, how it thinks, and how to get the most out of every session.",
};

export default function ClaudeCodeGuide() {
  return (
    <ResourceLayout
      tag="Claude Code"
      title="Claude Code: The Full Picture"
      subtitle="Everything worth knowing"
      intro="Claude Code is Anthropic's agentic coding environment. It runs in your terminal or IDE, has direct access to your file system, and can execute commands, read and edit code, and reason about architecture across an entire codebase. This guide is everything I have learned using it in production."
      sections={[
        {
          heading: "How it actually works",
          content: (
            <>
              <p>
                Most AI coding tools work on snippets. You highlight code, ask a
                question, get a suggestion. Claude Code works on context. When
                you open a session, it reads your project structure, understands
                the relationships between files, and reasons about changes in
                terms of the whole codebase, not just the piece in front of it.
              </p>
              <p>
                This matters because most bugs and bad decisions in software are
                not local problems. They are systemic ones. A tool that only
                sees the function you selected cannot catch the architectural
                mistake three layers up. Claude Code can.
              </p>
              <p>
                Underneath it is a large language model running as an agent,
                meaning it can take sequences of actions, observe results, and
                adjust. It does not just generate code. It reads a file,
                understands it, edits it, runs tests, observes failures, and
                tries again.
              </p>
            </>
          ),
        },
        {
          heading: "Key capabilities",
          content: (
            <>
              <div className="space-y-4">
                {[
                  {
                    title: "File system access",
                    desc: "Claude Code reads and writes files directly. It does not need you to paste code in. Point it at a directory and it navigates it.",
                  },
                  {
                    title: "Command execution",
                    desc: "It can run shell commands, install packages, start dev servers, and run tests, then interpret the output to inform its next action.",
                  },
                  {
                    title: "Multi-file reasoning",
                    desc: "Changes that span multiple files are handled coherently. Refactoring a component, updating its tests, and adjusting imports across the project, all in one go.",
                  },
                  {
                    title: "CLAUDE.md awareness",
                    desc: "It reads a CLAUDE.md file in your project root at the start of every session. This is how you give it persistent context about your stack, conventions, and preferences.",
                  },
                  {
                    title: "Memory system",
                    desc: "Across sessions, Claude Code can maintain memory about the project, your preferences, and feedback you have given. This compounds over time.",
                  },
                  {
                    title: "Plugin and skill system",
                    desc: "You can extend Claude Code with custom plugins and skills that add reusable workflows, agents, and slash commands.",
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
          heading: "Permission model",
          content: (
            <>
              <p>
                Claude Code asks for permission before taking actions it cannot
                reverse. Editing files, running commands, and making network
                requests all have approval flows you can configure.
              </p>
              <p>
                You can run in different permission modes depending on how much
                autonomy you want to grant:
              </p>
              <div className="mt-2 space-y-3">
                {[
                  {
                    mode: "Default",
                    desc: "Approves read operations automatically, asks for confirmation on writes and shell commands.",
                  },
                  {
                    mode: "Auto-approve",
                    desc: "Runs without prompting. Fast, but means you need to review output carefully after the fact.",
                  },
                  {
                    mode: "Restricted",
                    desc: "Asks for approval on everything. Slower but gives you full visibility into every action taken.",
                  },
                ].map((item) => (
                  <div key={item.mode} className="flex gap-4">
                    <span className="text-foreground mt-0.5 w-24 shrink-0 text-sm font-medium">
                      {item.mode}
                    </span>
                    <p className="text-base">{item.desc}</p>
                  </div>
                ))}
              </div>
            </>
          ),
        },
        {
          heading: "Getting the most out of it",
          content: (
            <>
              <div className="space-y-4">
                {[
                  {
                    title: "Invest in CLAUDE.md",
                    desc: "Every constraint, convention, and preference you put in CLAUDE.md saves you from explaining it every session. Treat it like onboarding documentation for a new team member.",
                  },
                  {
                    title: "Give feedback explicitly",
                    desc: 'Claude Code learns from correction within a session. "Do not do X" followed by the right approach teaches it for the rest of the conversation, and can be saved to memory for future sessions.',
                  },
                  {
                    title: "Use agents for parallel work",
                    desc: "Claude Code can spawn subagents to handle independent tasks in parallel. Research, build, and test simultaneously rather than sequentially.",
                  },
                  {
                    title: "Scope tightly",
                    desc: "Broad requests produce broad output. The more specific your task, the higher quality the result. Break large tasks into focused steps.",
                  },
                  {
                    title: "Review before you approve",
                    desc: "The tool is fast. Do not let speed become a reason to skip review. Understand what changed and why before moving on.",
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
      ]}
    />
  );
}
