"use client";

import { motion } from "framer-motion";

const entries = [
  "CloudBees",
  "NetWitness",
  "Civix",
  "Sprintt",
  "Paul Consulting Group",
  "Reef Marketing Group",
  "Confidential GovTech",
];

export function Masthead() {
  return (
    <section
      aria-label="Companies Ricardo has worked with"
      className="px-6 md:px-8 py-14 border-y border-border bg-surface/40"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="shrink-0 text-[11px] font-mono tracking-[0.24em] uppercase text-muted"
        >
          Trusted by / Built at
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          {entries.map((name, i) => (
            <div key={name} className="flex items-center gap-6">
              <span className="font-serif italic text-2xl md:text-3xl text-foreground tracking-tight">
                {name}
              </span>
              {i < entries.length - 1 && (
                <span aria-hidden className="text-hairline">
                  /
                </span>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
