import type { Metadata } from "next";
import { GuideLayout } from "@/components/GuideLayout";
import {
  GuideCallout,
  GuideList,
  GuideCodeBlock,
  GuidePullQuote,
} from "@/components/GuideBlocks";
import { getResource } from "@/lib/resources";

const resource = getResource("claude-plugins")!;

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

export default function ClaudePluginsGuide() {
  return (
    <GuideLayout
      resource={resource}
      lead="Plugins are how you encode your team's way of working and carry it across projects. They are also simpler than most documentation makes them look: directories with conventions, discovered automatically, shared via GitHub. Here is what you actually need to know."
      sections={[
        {
          id: "what",
          index: "01",
          eyebrow: "The essence",
          heading: "What a plugin is.",
          content: (
            <>
              <p>
                A plugin is a directory containing some combination of skills, agents, and hooks, with a minimal manifest at the root. Claude Code auto-discovers everything at the plugin root. You do not declare what is inside, the tool finds it.
              </p>
              <GuidePullQuote>
                Conventions over configuration. If you are editing plugin.json to list your skills, you are fighting the tool.
              </GuidePullQuote>
              <p>
                That model is why good plugins stay small. One plugin per concern, composed together in a project, rather than one monolith that tries to own everything.
              </p>
            </>
          ),
        },
        {
          id: "structure",
          index: "02",
          eyebrow: "Layout",
          heading: "Directory structure.",
          content: (
            <>
              <p>
                The canonical shape. Skills, agents, and hooks live at the plugin root, not in nested folders. This is the most common place people trip.
              </p>
              <GuideCodeBlock
                label="my-plugin/"
                code={`my-plugin/
├── plugin.json
├── skills/
│   ├── push/SKILL.md
│   └── pr/SKILL.md
├── agents/
│   └── reviewer/AGENT.md
└── hooks/
    └── pre-commit/HOOK.md`}
              />
              <GuideCallout kind="watch" title="Where people get stuck">
                <p>
                  Skills in <code>plugin/src/skills/</code> do not get discovered. They must live at <code>plugin/skills/</code>. Same for agents and hooks. Auto-discovery only scans the root.
                </p>
              </GuideCallout>
            </>
          ),
        },
        {
          id: "manifest",
          index: "03",
          eyebrow: "The manifest",
          heading: "plugin.json, kept minimal.",
          content: (
            <>
              <p>
                Keep this file boring. The more you add, the more you fight auto-discovery.
              </p>
              <GuideCodeBlock
                label="plugin.json"
                code={`{
  "name": "my-plugin",
  "description": "What this plugin does, in one sentence.",
  "version": "0.1.0",
  "author": { "name": "Your Name" },
  "license": "MIT"
}`}
              />
              <p>
                Do not add a skills array. Do not add an agents array. Auto-discovery handles registration. Declaring explicitly conflicts with discovery and causes skills to silently fail to load. This is the top-reported plugin bug, and it is almost always a manifest that is trying to do too much.
              </p>
            </>
          ),
        },
        {
          id: "install",
          index: "04",
          eyebrow: "Distribution",
          heading: "Installation and sharing.",
          content: (
            <>
              <GuideList
                items={[
                  {
                    term: "From GitHub",
                    desc: "Point Claude Code at a GitHub repo containing your plugin. It clones into the local plugin cache and registers on the next session.",
                  },
                  {
                    term: "Local development",
                    desc: "Symlink or copy your plugin directory directly into the cache. Run /reload-plugins or start a new session to pick up changes.",
                  },
                  {
                    term: "Updating",
                    desc: "Pull changes and clear the plugin cache. Claude Code does not auto-update installed plugins, by design, to avoid surprises.",
                  },
                  {
                    term: "Namespacing",
                    desc: "Agents and skills are prefixed with the plugin name. An agent called reviewer inside my-plugin is invoked as @my-plugin:reviewer.",
                  },
                ]}
              />
            </>
          ),
        },
        {
          id: "issues",
          index: "05",
          eyebrow: "When things break",
          heading: "Common issues.",
          content: (
            <>
              <GuideList
                items={[
                  {
                    term: "Skills are not loading",
                    desc: "Check SKILL.md has user-invocable: true in frontmatter and lives at the plugin root, not in a nested subdirectory. Test by invoking a skill rather than trusting the reload count.",
                  },
                  {
                    term: "Stale cache",
                    desc: "Marketplace clone changes are not picked up until the cache is cleared. Remove the plugin cache directory and reinstall.",
                  },
                  {
                    term: "Agents not referenced",
                    desc: "Agent names are prefixed by plugin name. Use @plugin-name:agent-name, not just @agent-name.",
                  },
                  {
                    term: "Hook not firing",
                    desc: "Check HOOK.md has the correct event in frontmatter (pre-commit, post-task, etc.) and that the hook script is executable if it shells out.",
                  },
                ]}
              />
            </>
          ),
        },
        {
          id: "steal",
          index: "06",
          eyebrow: "Worth building",
          heading: "Plugins worth stealing.",
          content: (
            <>
              <p>
                Patterns I have shipped across client projects that are worth starting from:
              </p>
              <GuideList
                items={[
                  {
                    term: "A dev-workflow plugin",
                    desc: "Skills for push, pr, check, new-feature. Agents for reviewer, security, qa. One plugin covers the daily surface of engineering work.",
                  },
                  {
                    term: "A brand plugin",
                    desc: "Hooks that load your design tokens. A skill that scaffolds a new component in your house style. Saves the \"does this look right\" back-and-forth.",
                  },
                  {
                    term: "A compliance plugin",
                    desc: "Hooks that block committing secrets. Skills that produce SOC2-ready audit notes. Guardrails, automated.",
                  },
                  {
                    term: "A content plugin",
                    desc: "Skills for drafting LinkedIn posts, blog posts, newsletters in your voice. Your voice, encoded, reusable.",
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
