"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

const items = [
  {
    name: "Dark mode for the wallboard",
    from: "A VP, twice",
    reach: 40,
    impact: 0.5,
    confidence: 0.5,
    effort: 2,
  },
  {
    name: "Custom report builder",
    from: "One large account",
    reach: 120,
    impact: 1,
    confidence: 0.5,
    effort: 8,
  },
  {
    name: "New icon set",
    from: "A hallway chat",
    reach: 200,
    impact: 0.25,
    confidence: 0.5,
    effort: 1,
  },
  {
    name: "Faster alert triage",
    from: "31 support tickets",
    reach: 900,
    impact: 2,
    confidence: 0.8,
    effort: 4,
  },
  {
    name: "Fix search timeouts",
    from: "Usage data",
    reach: 700,
    impact: 2,
    confidence: 0.9,
    effort: 3,
  },
].map((item) => ({
  ...item,
  score: Math.round((item.reach * item.impact * item.confidence) / item.effort),
}));

const byScore = [...items].sort((a, b) => b.score - a.score);

const modes = [
  { id: "loudest", label: "Loudest voice" },
  { id: "evidence", label: "Evidence" },
] as const;

export function PrioritizeDemo() {
  const [mode, setMode] = useState<(typeof modes)[number]["id"]>("loudest");
  const evidence = mode === "evidence";
  const ordered = evidence ? byScore : items;

  return (
    <div className="flex h-full flex-col bg-white p-6 md:p-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-2xl font-semibold tracking-tight md:text-3xl">
          Next quarter
        </p>
        <div
          role="group"
          aria-label="Rank the roadmap by"
          className="bg-surface flex self-start rounded-lg p-1"
        >
          {modes.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mode === m.id}
              onClick={() => setMode(m.id)}
              className={cn(
                "rounded-md px-4 py-2 text-sm font-medium transition-colors",
                mode === m.id
                  ? "bg-foreground text-background"
                  : "text-muted hover:text-foreground"
              )}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <ol className="mt-5">
        {ordered.map((item, i) => (
          <motion.li
            key={item.name}
            layout="position"
            transition={{ duration: 0.45, ease: "easeOut" }}
            className={cn(
              "border-border flex items-center gap-4 border-b bg-white py-2 transition-colors",
              i > 1 && "text-muted"
            )}
          >
            <span className="w-5 text-lg font-semibold tabular-nums">
              {i + 1}
            </span>
            <span className="flex-1">
              <span className="block text-base leading-snug font-medium md:text-lg">
                {item.name}
              </span>
              <span className="text-muted text-sm">{item.from}</span>
            </span>
            <span
              className={cn(
                "text-right transition-opacity",
                evidence ? "opacity-100" : "opacity-0"
              )}
            >
              <span className="block text-lg font-semibold tabular-nums">
                {item.score}
              </span>
              <span className="text-muted text-xs">RICE</span>
            </span>
          </motion.li>
        ))}
      </ol>

      <p aria-live="polite" className="text-muted mt-auto pt-4 text-sm">
        {evidence
          ? "Reach, impact, and confidence, divided by effort. The two quietest requests are now the top two."
          : "Ranked by who asked most recently. Try ranking it by evidence."}
      </p>
    </div>
  );
}
