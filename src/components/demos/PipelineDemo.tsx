"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  GuideStage,
  PrototypeStage,
  RequirementStage,
  SheetStage,
  TestStage,
} from "./PipelineStages";

const stages = [
  { name: "Spreadsheet", next: "Write the requirement", View: SheetStage },
  { name: "Requirement", next: "Build the prototype", View: RequirementStage },
  { name: "Prototype", next: "Test it", View: PrototypeStage },
  { name: "Test", next: "Write the guide", View: TestStage },
  { name: "Guide", next: "Start again", View: GuideStage },
];

/** One spreadsheet row, carried from request to training guide. Sample data. */
export function PipelineDemo() {
  const [at, setAt] = useState(0);
  const { View, next } = stages[at];

  return (
    <div className="flex h-full min-w-0 flex-col bg-white p-6 md:p-10">
      <ol className="grid grid-cols-5 gap-1.5">
        {stages.map((s, i) => (
          <li key={s.name}>
            <button
              type="button"
              onClick={() => setAt(i)}
              aria-current={i === at ? "step" : undefined}
              className="group w-full py-1 text-left"
            >
              <span
                className={cn(
                  "block h-1 rounded-full transition-colors duration-300",
                  i <= at
                    ? "bg-foreground"
                    : "bg-border group-hover:bg-muted/50"
                )}
              />
              <span
                className={cn(
                  "mt-2 hidden text-xs sm:block",
                  i === at ? "text-foreground font-medium" : "text-muted"
                )}
              >
                {s.name}
              </span>
              <span className="sr-only sm:hidden">{s.name}</span>
            </button>
          </li>
        ))}
      </ol>

      <div aria-live="polite" className="grid grow items-center py-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={at}
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -32 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="min-w-0"
          >
            <View />
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={() => setAt((at + 1) % stages.length)}
        className="bg-foreground text-background hover:bg-accent/85 self-start rounded-lg px-6 py-3 text-sm font-medium transition-colors"
      >
        {next}
      </button>
    </div>
  );
}
