"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const stats = [
  { k: "01", label: "Years shipping", value: "10+" },
  { k: "02", label: "Domains", value: "GovTech · Cyber · DevOps" },
  { k: "03", label: "Current focus", value: "AI, LLM strategy" },
  { k: "04", label: "Based in", value: "Freeport, FL" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 md:pt-40 md:pb-24 px-6 md:px-8">
      {/* Background: soft grid fading into the page */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, #E4E4E7 1px, transparent 1px), linear-gradient(to bottom, #E4E4E7 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 30% 30%, black 40%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 30% 30%, black 40%, transparent 75%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Top meta row */}
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.08, delayChildren: 0.05 }}
          className="flex flex-wrap items-center gap-3 mb-10 md:mb-14"
        >
          <motion.span
            variants={fadeUp}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface/80 backdrop-blur border border-border text-xs text-muted"
          >
            <span className="relative flex w-2 h-2">
              <span className="status-pulse absolute inline-flex w-full h-full rounded-full bg-emerald-500" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono tracking-wide">Now</span>
            <span>Shipping AI intake for a GovTech client via Sprintt</span>
          </motion.span>
          <motion.span
            variants={fadeUp}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="hidden md:inline text-xs font-mono text-muted tracking-wider"
          >
            / Accepting 1 new engagement this quarter
          </motion.span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-end">
          {/* Left: type */}
          <motion.div
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.1, delayChildren: 0.15 }}
            className="md:col-span-8"
          >
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-[10px] sm:text-xs font-mono tracking-[0.18em] sm:tracking-[0.22em] uppercase text-muted mb-6"
            >
              <span className="whitespace-nowrap">Ricardo Ramirez</span>
              <span className="mx-1.5 sm:mx-2 text-hairline">·</span>
              <span className="whitespace-nowrap">Product Builder</span>
              <span className="hidden sm:inline">
                <span className="mx-2 text-hairline">·</span>
                <span className="whitespace-nowrap">Est. 2014</span>
              </span>
            </motion.p>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="display-serif text-[4rem] leading-[0.9] sm:text-7xl md:text-[8.5rem] md:leading-[0.85] text-foreground"
            >
              Product
              <br />
              <span className="italic text-muted">Builder.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="mt-10 text-lg md:text-xl text-muted max-w-xl leading-relaxed"
            >
              Strategy without execution is just a slide deck. I close that gap,
              from discovery to delivery, with the accountability to own what
              ships.
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-accent transition-colors"
              >
                See selected work
                <span aria-hidden>→</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground text-sm font-medium rounded-lg hover:bg-surface transition-colors"
              >
                Start a project
              </a>
              <a
                href="/resources"
                className="group inline-flex items-center gap-2 px-2 py-3 text-sm text-muted hover:text-foreground transition-colors"
              >
                Read the writing
                <span
                  aria-hidden
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right: annotated portrait */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
            className="md:col-span-4 relative"
          >
            <div className="relative mx-auto max-w-xs md:max-w-full">
              <img
                src="/brand/headshots/ricardo-ramirez-product-builder.jpg"
                alt="Ricardo Ramirez, Product Builder"
                className="w-full aspect-[4/5] rounded-xl object-cover object-top border border-border"
              />

              {/* Annotations */}
              <div className="hidden md:block pointer-events-none">
                <div className="absolute -left-28 top-6 flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-muted whitespace-nowrap">
                    Founder, Sprintt
                  </span>
                  <span className="h-px w-16 bg-hairline" />
                </div>
                <div className="absolute -right-20 top-1/2 flex items-center gap-2">
                  <span className="h-px w-14 bg-hairline" />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-muted whitespace-nowrap">
                    Dev → PM → Ops
                  </span>
                </div>
                <div className="absolute -left-24 bottom-10 flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-muted whitespace-nowrap">
                    10+ years shipping
                  </span>
                  <span className="h-px w-12 bg-hairline" />
                </div>
              </div>

              {/* Caption chip */}
              <div className="mt-4 flex items-center justify-between text-[11px] font-mono text-muted">
                <span>FIG 01 · RDR</span>
                <span>FREEPORT, FL</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom meta strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55, ease: "easeOut" }}
          className="mt-20 md:mt-28 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-border pt-8"
        >
          {stats.map((s) => (
            <div key={s.k} className="flex flex-col">
              <span className="text-[10px] font-mono text-muted tracking-widest uppercase mb-2">
                {s.k} · {s.label}
              </span>
              <span className="text-base md:text-lg text-foreground tracking-tight">
                {s.value}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
