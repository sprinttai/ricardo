import type { Metadata } from "next";
import { GuideLayout } from "@/components/GuideLayout";
import {
  GuideCallout,
  GuideList,
  GuidePullQuote,
  GuideCodeBlock,
} from "@/components/GuideBlocks";
import { getResource } from "@/lib/resources";

const resource = getResource("claude-code-getting-started")!;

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

export default function ClaudeCodeGettingStarted() {
  return (
    <GuideLayout
      resource={resource}
      lead="It is not a chat box with a code plugin. It is an agent that operates directly in your codebase, reading files, running commands, editing code, and reasoning about architecture. The first session is either disorienting or transformative. This guide makes it the second."
      sections={[
        {
          id: "need",
          heading: "What you actually need.",
          content: (
            <>
              <GuideList
                items={[
                  {
                    term: "An Anthropic account",
                    desc: "Install the CLI. The CLI is more powerful than the web UI for real work. Web UI is fine for exploration.",
                  },
                  {
                    term: "Node.js installed",
                    desc: "Run node --version to confirm. If empty, grab it from nodejs.org. Nothing about this step is subtle.",
                  },
                  {
                    term: "A real project directory",
                    desc: "Even if empty. Claude Code thinks in terms of a project, not a chat thread. Give it somewhere to live.",
                  },
                  {
                    term: "One sentence of intent",
                    desc: 'Not a spec. A sentence. "I want a Next.js portfolio with a contact form." That is enough to start. The rest emerges.',
                  },
                ]}
              />
            </>
          ),
        },
        {
          id: "first",
          heading: "Context first. Tasks second.",
          content: (
            <>
              <p>
                The most important thing to understand: Claude Code reads your
                project context automatically. It knows what files exist, what
                stack you are on, what conventions you have already set. You do
                not need to paste code in.
              </p>
              <p>
                Start with context, not requests. Tell it what you are trying to
                do and the constraints that matter. A CLAUDE.md file in your
                project root is the single highest-leverage move you can make.
                It is read at the start of every session, forever.
              </p>
              <GuideCodeBlock
                label="CLAUDE.md · minimal starting point"
                code={`# Project
Portfolio site for Jane Doe.

## Stack
- Next.js 15 (App Router), TypeScript, Tailwind v4
- Framer Motion for entrance animations only
- Resend for contact form

## Conventions
- Named exports, PascalCase components
- No inline styles. Tailwind only.
- Keep files under 200 lines.
- Never use em-dashes in copy.

## Commands
- npm run dev (localhost:3000)
- npm run build
- npm run lint`}
              />
              <GuideCallout kind="key" title="The first message move">
                <p>
                  Lead with intent, stack, and constraints. Ask Claude Code to
                  read CLAUDE.md and then scaffold the initial shape. You will
                  save yourself hours of correction over the next week.
                </p>
              </GuideCallout>
            </>
          ),
        },
        {
          id: "work",
          heading: "How to work with it, not just use it.",
          content: (
            <>
              <p>
                The most common mistake new users make is treating Claude Code
                like a code generator. You paste a request, it produces code,
                you copy the output somewhere. That workflow misses the point
                entirely.
              </p>
              <p>
                Claude Code is a collaborator. It maintains context across the
                whole session. Ask it to build something, review what it built,
                push back on what you do not like, ask it to explain decisions
                you do not understand. The back-and-forth is where the value is.
              </p>
              <GuideList
                items={[
                  {
                    term: "Read before edit",
                    desc: "Claude does this automatically. You can still ask it to confirm its understanding first. One sentence of reflection often prevents five minutes of undo.",
                  },
                  {
                    term: "Ask for reasoning before accepting architecture",
                    desc: '"Before you implement, tell me why this shape over two alternatives." Forces explicit tradeoffs. You catch bad defaults early.',
                  },
                  {
                    term: "Describe what is wrong specifically",
                    desc: 'Not "this does not work." Rather: "the form submits twice on double-click. The handler is not debounced and does not disable the button on submit."',
                  },
                  {
                    term: "Run commands inline",
                    desc: "Use shell execution to test as you go. npm run dev. npm test. Fast feedback loops beat careful code review for small changes.",
                  },
                  {
                    term: "Review diffs",
                    desc: "Always. Speed is intoxicating. Do not let speed become a reason to approve changes you did not read.",
                  },
                ]}
              />
            </>
          ),
        },
        {
          id: "expect",
          heading: "What to expect.",
          content: (
            <>
              <p>
                First sessions are often disorienting. The tool moves fast and
                makes decisions without always asking for approval. That is by
                design. It is trying to be useful, not cautious. You will
                develop a feel for when to let it run and when to pause and ask
                for an explanation.
              </p>
              <p>
                Expect to course-correct. The agent will occasionally make
                assumptions you disagree with. This is normal. Correct it
                clearly and specifically. It will adjust.
              </p>
              <GuidePullQuote>
                By the end of a focused two-hour session, most people have
                shipped something real. That pace is the point.
              </GuidePullQuote>
              <p>
                If you are moving slower than that, the bottleneck is usually
                prompt clarity or scope management, not the tool.
              </p>
            </>
          ),
        },
        {
          id: "pitfalls",
          heading: "Common pitfalls, and the fix.",
          content: (
            <>
              <GuideList
                items={[
                  {
                    term: "Vague first message",
                    desc: '"Build me a site" gets you a generic site. Specify stack, intent, and constraints. Write CLAUDE.md before the first task.',
                  },
                  {
                    term: "Accepting all file edits blind",
                    desc: "The speed is a trap. Read the diff. You are the PM, engineer, and QA in one. Review is not optional.",
                  },
                  {
                    term: "Letting scope creep in real time",
                    desc: 'Claude will happily implement everything you mention. If you say "also, while you\'re there…" three times, you have a bloated commit. Save those for new sessions.',
                  },
                  {
                    term: "Never using memory",
                    desc: "Persistent memory exists for a reason. Teach it preferences once, not every session. That is the compounding return.",
                  },
                ]}
              />
              <GuideCallout kind="watch" title="One rule I never break">
                <p>
                  Never let the agent commit or push on your behalf without your
                  explicit ask. Destructive, remote-visible actions earn a
                  review. Always.
                </p>
              </GuideCallout>
            </>
          ),
        },
        {
          id: "milestone",
          heading: "The first-week milestone.",
          content: (
            <>
              <p>
                You are doing this right if, one week in, all of the following
                are true:
              </p>
              <GuideList
                items={[
                  {
                    term: "You have shipped something real",
                    desc: "Not a demo. A deployed thing. Even small. Even ugly. Real.",
                  },
                  {
                    term: "Your CLAUDE.md is longer than when you started",
                    desc: "You have encoded preferences. The next session begins better than the last one ended.",
                  },
                  {
                    term: "You have pushed back at least five times",
                    desc: "Argued a decision. Rejected a default. That muscle is the one that matters.",
                  },
                  {
                    term: "You have a rhythm",
                    desc: "You know when to let it run, when to pause, when to review, when to commit. The tool feels like yours.",
                  },
                ]}
              />
            </>
          ),
        },
      ]}
    />
  );
}
