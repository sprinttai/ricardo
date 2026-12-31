import type { Metadata } from "next";
import { ResourceLayout } from "@/components/ResourceLayout";

export const metadata: Metadata = {
  title: "Building Claude Plugins | Ricardo Ramirez",
  description:
    "How to build, structure, and distribute Claude plugins. Covers plugin.json, agents, hooks, and getting auto-discovery to work.",
};

export default function ClaudePluginsGuide() {
  return (
    <ResourceLayout
      tag="Claude Code"
      title="Building Claude Plugins"
      subtitle="Extend Claude for your team"
      intro="Claude plugins let you package reusable workflows, agents, and skills into a distributable unit that any Claude Code user can install. If you find yourself giving Claude the same context repeatedly, or if your team needs consistent behavior across sessions, a plugin is the answer."
      sections={[
        {
          heading: "What a plugin is",
          content: (
            <>
              <p>
                A Claude plugin is a directory with a defined structure that
                Claude Code recognizes when installed. At minimum it contains a
                plugin.json manifest. On top of that, you can include skills
                (reusable workflow instructions), agents (specialized
                subagents), and hooks (event-triggered automations).
              </p>
              <p>
                Plugins live in a plugin marketplace or can be installed
                locally. Once installed, their skills become available as slash
                commands, their agents become referenceable with @, and their
                hooks fire automatically on configured events.
              </p>
            </>
          ),
        },
        {
          heading: "Plugin structure",
          content: (
            <>
              <div className="bg-surface border-border text-muted space-y-1 rounded-lg border p-4 font-mono text-sm">
                <p>my-plugin/</p>
                <p className="pl-4">.claude-plugin/</p>
                <p className="pl-8">plugin.json</p>
                <p className="pl-4">skills/</p>
                <p className="pl-8">my-skill/</p>
                <p className="pl-12">SKILL.md</p>
                <p className="pl-4">agents/</p>
                <p className="pl-8">my-agent/</p>
                <p className="pl-12">AGENT.md</p>
                <p className="pl-4">hooks/</p>
                <p className="pl-8">pre-commit/</p>
                <p className="pl-12">HOOK.md</p>
              </div>
              <p className="mt-4">
                The key rule: skills, agents, and hooks live at the root of the
                plugin directory. Claude Code uses auto-discovery: it scans
                these directories and registers everything it finds. You do not
                need to declare them in plugin.json.
              </p>
            </>
          ),
        },
        {
          heading: "plugin.json",
          content: (
            <>
              <p>
                The manifest file identifies your plugin and provides metadata.
                Keep it minimal.
              </p>
              <div className="bg-surface border-border mt-3 overflow-x-auto rounded-lg border p-5">
                <pre className="text-foreground font-mono text-sm leading-relaxed">{`{
  "name": "my-plugin",
  "description": "What this plugin does",
  "version": "0.1.0",
  "author": { "name": "Your Name" },
  "license": "MIT"
}`}</pre>
              </div>
              <p className="mt-4">
                Do not add a skills array or agents array to plugin.json.
                Auto-discovery handles registration. Adding explicit arrays can
                conflict with discovery and cause skills to not load.
              </p>
            </>
          ),
        },
        {
          heading: "Installation",
          content: (
            <>
              <p>
                Plugins can be installed from a GitHub repository using the
                Claude Code plugin system. Once installed, they are cached
                locally and available in every session.
              </p>
              <div className="mt-2 space-y-3">
                {[
                  {
                    step: "From GitHub",
                    desc: "Point Claude Code at a GitHub repo containing your plugin. It clones the repo to the plugin marketplace directory and registers the plugin.",
                  },
                  {
                    step: "Local development",
                    desc: "For development, you can symlink or copy your plugin directory directly into the marketplace cache. Changes are picked up on the next session start or after running /reload-plugins.",
                  },
                  {
                    step: "Updating",
                    desc: "Pull changes to the marketplace clone and clear the plugin cache to pick up updates. Claude Code does not auto-update installed plugins.",
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="border-border border-b pb-4 last:border-0"
                  >
                    <p className="text-foreground mb-1 font-medium">
                      {item.step}
                    </p>
                    <p className="text-base">{item.desc}</p>
                  </div>
                ))}
              </div>
            </>
          ),
        },
        {
          heading: "Common issues",
          content: (
            <>
              <div className="space-y-4">
                {[
                  {
                    issue: "Skills not loading",
                    fix: "Check that SKILL.md has user-invocable: true in its frontmatter and that skills live at the plugin root, not in a nested subdirectory. The /reload-plugins count showing 0 is a display bug in some versions, so test by actually invoking a skill.",
                  },
                  {
                    issue: "Stale cache",
                    fix: "Changes to the marketplace clone are not picked up until the cache is cleared. Remove the plugin cache directory and reinstall.",
                  },
                  {
                    issue: "Agents not referenced",
                    fix: "Agent names are prefixed with the plugin name. An agent named reviewer in my-plugin is referenced as @my-plugin:reviewer.",
                  },
                ].map((item) => (
                  <div
                    key={item.issue}
                    className="border-border border-b pb-4 last:border-0"
                  >
                    <p className="text-foreground mb-1 font-medium">
                      {item.issue}
                    </p>
                    <p className="text-base">{item.fix}</p>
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
