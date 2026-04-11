"use client";

import { motion } from "framer-motion";

export function SprinttSection() {
  return (
    <section className="px-8 py-32 max-w-5xl mx-auto border-t border-border">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
      >
        <div className="space-y-6">
          <img
            src="/brand/logos/png/Black logo - no background.png"
            alt="Sprintt"
            className="h-6 w-auto"
          />
          <h2 className="text-4xl font-semibold tracking-tight text-foreground leading-tight">
            If this is the kind of thinking your team needs, this is how we work together.
          </h2>
          <p className="text-muted leading-relaxed">
            Sprintt is my AI consulting firm. We help product teams implement AI strategy, build operating models, and move faster without breaking what works. If you have a problem worth solving, we should talk.
          </p>
          <a
            href="https://sprintt.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-accent transition-colors"
          >
            Visit Sprintt
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
          className="space-y-4"
        >
          {[
            { title: "AI Strategy", desc: "Find where AI creates real leverage in your product and your team's workflow — and build a plan to capture it." },
            { title: "Product Operating Models", desc: "Build the processes, frameworks, and data infrastructure that turn a group of PMs into a high-performing product org." },
            { title: "Hands-On Consulting", desc: "Not slide decks. Embedded work alongside your team to define, build, and ship — with accountability for outcomes." },
          ].map((item) => (
            <div key={item.title} className="p-6 bg-surface rounded-xl border border-border">
              <p className="text-sm font-semibold text-foreground mb-1">{item.title}</p>
              <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
