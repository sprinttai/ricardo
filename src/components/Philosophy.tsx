"use client";

import { motion } from "framer-motion";

export function Philosophy() {
  return (
    <section
      aria-label="Philosophy"
      className="relative px-6 md:px-8 py-28 md:py-40 border-t border-border"
    >
      <div className="max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-[11px] font-mono tracking-[0.24em] uppercase text-muted mb-10"
        >
          §02 · Philosophy
        </motion.p>

        <motion.blockquote
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.08] tracking-tight text-foreground max-w-5xl"
        >
          <span className="italic text-muted">“</span>
          I started as a developer. That is not a footnote. It shapes how I
          scope work, talk to engineers, and know when something is{" "}
          <span className="italic">actually hard</span> versus just poorly
          defined.
          <span className="italic text-muted">”</span>
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-10 md:mt-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-foreground inline-block" />
            <span className="text-sm text-muted">
              Ricardo Ramirez, on why the work is the point.
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              "Developer",
              "Product Owner",
              "Senior PM",
              "Product Operations",
              "Founder",
            ].map((t, i, arr) => (
              <span
                key={t}
                className="text-[11px] font-mono text-muted tracking-wide"
              >
                {t}
                {i < arr.length - 1 && (
                  <span className="mx-2 text-hairline">→</span>
                )}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
