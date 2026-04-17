"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "AI Strategy",
    desc: "Where AI creates real leverage in your product and team, and a plan to capture it. No vision deck theater.",
  },
  {
    title: "Product Operating Models",
    desc: "The processes, frameworks, and data spine that turn a group of PMs into a high-performing product org.",
  },
  {
    title: "Embedded Consulting",
    desc: "Hands on keyboard alongside your team to define, build, and ship. Accountable for outcomes, not decks.",
  },
];

export function SprinttSection() {
  return (
    <section
      aria-label="Sprintt"
      className="px-6 md:px-8 py-28 md:py-36 border-t border-border"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
        >
          <div>
            <p className="text-[11px] font-mono tracking-[0.24em] uppercase text-muted mb-4">
              §05 · Consulting
            </p>
            <h2 className="font-serif italic text-5xl md:text-6xl tracking-tight text-foreground">
              Work with me, formally.
            </h2>
          </div>
          <a
            href="https://sprintt.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-5 py-3 bg-foreground text-background text-sm rounded-lg hover:bg-accent transition-colors"
          >
            Visit Sprintt
            <span
              aria-hidden
              className="transition-transform group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="md:col-span-5 space-y-6"
          >
            <img
              src="/brand/logos/svg/Black logo - no background.svg"
              alt="Sprintt"
              className="h-7 w-auto"
            />
            <p className="text-foreground text-xl md:text-2xl font-serif leading-snug">
              Sprintt is my AI consulting firm. Small engagements, senior
              craft, real outcomes.
            </p>
            <p className="text-muted leading-relaxed text-sm md:text-base max-w-md">
              I partner with product leaders and founders who need AI work
              done right the first time. Strategy that lands, operating
              models that hold, code that ships.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {["Anthropic", "OpenAI", "Google Vertex", "Snowflake", "Claude Code"].map(
                (t) => (
                  <span
                    key={t}
                    className="text-[11px] font-mono tracking-wide text-muted border border-border rounded-md px-2 py-0.5"
                  >
                    {t}
                  </span>
                )
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="md:col-span-7 grid grid-cols-1 gap-4"
          >
            {services.map((s, i) => (
              <div
                key={s.title}
                className="group flex gap-6 p-6 md:p-7 bg-surface rounded-xl border border-border hover:border-foreground/30 transition-colors"
              >
                <span className="text-[11px] font-mono text-muted tracking-widest pt-1">
                  0{i + 1}
                </span>
                <div className="flex-1">
                  <p className="text-base font-semibold text-foreground mb-2">
                    {s.title}
                  </p>
                  <p className="text-sm text-muted leading-relaxed">
                    {s.desc}
                  </p>
                </div>
                <span
                  aria-hidden
                  className="text-muted self-start pt-1 transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
