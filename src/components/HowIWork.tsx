"use client";

import { motion } from "framer-motion";

const steps = [
  {
    k: "01",
    title: "Diagnose",
    body: "Time with customers and the team, not just stakeholders. I surface the real problem before anyone writes a spec, so we fix the right thing.",
    tells: ["Voice of customer", "SQL", "Jobs-to-be-done"],
  },
  {
    k: "02",
    title: "Define",
    body: "Scope the smallest thing the team can actually ship that moves the metric. Kill work that cannot justify itself. No roadmap theater.",
    tells: ["RICE", "OKRs", "Hypotheses"],
  },
  {
    k: "03",
    title: "Build",
    body: "Embedded alongside design and engineering. I write the ticket, read the PR, unblock the ambiguity, and keep the scope honest as the work meets reality.",
    tells: ["Specs", "PR reviews", "Demos"],
  },
  {
    k: "04",
    title: "Own",
    body: "Launch is mile zero. I instrument, measure, iterate, and hold the line on accountability. Outcomes, not outputs.",
    tells: ["Analytics", "Experimentation", "Post-launch"],
  },
];

export function HowIWork() {
  return (
    <section
      aria-label="How I work"
      className="px-6 md:px-8 py-28 md:py-36 bg-foreground text-background relative overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #FAFAFA 1px, transparent 1px), linear-gradient(to bottom, #FAFAFA 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 90% 70% at 70% 30%, black 40%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 70% at 70% 30%, black 40%, transparent 80%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
        >
          <div>
            <p className="text-[11px] font-mono tracking-[0.24em] uppercase text-background/60 mb-4">
              §03 · Operating Model
            </p>
            <h2 className="font-serif italic text-5xl md:text-6xl tracking-tight">
              How I work.
            </h2>
          </div>
          <p className="text-sm text-background/70 max-w-sm leading-relaxed">
            Repeatable across domains. Adjusts to the team, not to a template.
            This is the loop clients actually get.
          </p>
        </motion.div>

        <ol className="grid grid-cols-1 md:grid-cols-4 gap-px bg-background/10 rounded-xl overflow-hidden border border-background/10">
          {steps.map((s, i) => (
            <motion.li
              key={s.k}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.08 }}
              className="bg-foreground p-8 md:p-10 flex flex-col gap-4"
            >
              <div className="flex items-baseline justify-between">
                <span className="text-[11px] font-mono tracking-[0.2em] text-background/50">
                  {s.k}
                </span>
                <span className="text-[11px] font-mono tracking-[0.2em] text-background/40">
                  Step
                </span>
              </div>
              <h3 className="font-serif text-3xl md:text-4xl tracking-tight">
                {s.title}.
              </h3>
              <p className="text-sm text-background/70 leading-relaxed">
                {s.body}
              </p>
              <div className="mt-auto pt-4 flex flex-wrap gap-2">
                {s.tells.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-mono tracking-wide text-background/60 border border-background/15 rounded-md px-2 py-0.5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
