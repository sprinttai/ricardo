"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** One client's year. The chevrons brighten as more of the work runs on AI. */
const months = [
  {
    when: "February",
    figure: "No plan",
    what: "No shared AI strategy, no guardrails and no agreed tools.",
    shade: "bg-white/15",
  },
  {
    when: "March",
    figure: "1,000",
    what: "raw requirements sorted by the first working project.",
    shade: "bg-white/25",
  },
  {
    when: "May",
    figure: "Renewed",
    what: "Requirements take half an hour, not a week. The contract is extended.",
    shade: "bg-white/40",
  },
  {
    when: "August",
    figure: "Real code",
    what: "Prototypes now run like the live product, so engineers keep them.",
    shade: "bg-white/60 text-foreground",
  },
  {
    when: "October",
    figure: "20 hours",
    what: "of testing handed back every week, by agents that check the work.",
    shade: "bg-white/80 text-foreground",
  },
  {
    when: "December",
    figure: "Hands-free",
    what: "Training guides rewrite themselves every two weeks.",
    shade: "bg-white text-foreground",
  },
];

export function YearTrack() {
  return (
    <motion.ol
      initial="before"
      whileInView="after"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ staggerChildren: 0.09 }}
      className="grid gap-y-7 [--tip:0.875rem] lg:grid-cols-6 lg:[--tip:1.5rem]"
    >
      {months.map((m, i) => (
        <li
          key={m.when}
          className="grid grid-cols-[6.5rem_1fr] items-start gap-x-5 lg:block"
        >
          <motion.p
            variants={{
              before: { opacity: 0, x: -28 },
              after: { opacity: 1, x: 0 },
            }}
            transition={{ duration: 0.45, ease: [0.65, 0, 0.15, 1] }}
            className={cn(
              "chev-shape flex h-12 items-center justify-center pl-2 text-sm font-medium lg:h-24 lg:text-base",
              i < months.length - 1 && "lg:-mr-3",
              m.shade
            )}
          >
            {m.when}
          </motion.p>
          <div className="lg:mt-5 lg:pr-4">
            <p className="text-2xl leading-none font-semibold tracking-tight lg:text-[1.65rem]">
              {m.figure}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              {m.what}
            </p>
          </div>
        </li>
      ))}
    </motion.ol>
  );
}
