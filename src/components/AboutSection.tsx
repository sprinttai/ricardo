"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const timeline = [
  { year: "2025", entry: "Founded Sprintt. Advising on AI product strategy." },
  { year: "2023", entry: "Led Product Ops at NetWitness. Built the function from zero." },
  { year: "2021", entry: "Senior PM at Civix. Scaled Go Elect across states." },
  { year: "2019", entry: "Product Owner at Paul Consulting. Cut fuel costs 15%." },
  { year: "2014", entry: "Founded Reef Marketing. Learned to ship by shipping." },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="px-6 md:px-8 py-28 md:py-36 border-t border-border"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
        >
          <div>
            <p className="text-[11px] font-mono tracking-[0.24em] uppercase text-muted mb-4">
              §04 · About
            </p>
            <h2 className="font-serif italic text-5xl md:text-6xl tracking-tight text-foreground">
              The full picture.
            </h2>
          </div>
          <Link
            href="/about"
            className="group inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors"
          >
            Read the long version
            <span
              aria-hidden
              className="transition-transform group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            className="md:col-span-5 relative"
          >
            <img
              src="/brand/headshots/ricardo-ramirez-product-builder.jpg"
              alt="Ricardo Ramirez"
              className="w-full rounded-xl object-cover object-top aspect-[4/5] border border-border"
            />
            <div className="mt-4 flex items-center justify-between text-[11px] font-mono text-muted">
              <span>FIG 02 · Freeport, FL</span>
              <span>2025</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
            className="md:col-span-7 space-y-8"
          >
            <div className="text-muted leading-relaxed space-y-5 text-base md:text-lg">
              <p>
                I started as a full-stack developer (ASP.NET, PHP, Node.js).
                That background is not decorative. It gives me the vocabulary
                to have real technical conversations, the instinct to catch
                scope creep before it lands in a sprint, and the credibility
                to push back when something is being over-engineered.
              </p>
              <p>
                Over 10 years I moved through every layer of product: developer,
                Product Owner, Senior PM, Product Operations. That path gave me
                range. I can run discovery, coach a team, fix a broken process,
                or go heads-down on a roadmap that actually reflects reality.
              </p>
              <p>
                Accountability is not a value I list. It is how I operate. I
                own outcomes, not just outputs, and I expect the same from the
                teams I work with.
              </p>
            </div>

            <div className="pt-8 border-t border-border">
              <p className="text-[11px] font-mono tracking-[0.24em] uppercase text-muted mb-6">
                Trajectory
              </p>
              <ul className="space-y-3">
                {timeline.map((t) => (
                  <li
                    key={t.year}
                    className="grid grid-cols-12 gap-4 items-baseline"
                  >
                    <span className="col-span-2 text-xs font-mono text-muted">
                      {t.year}
                    </span>
                    <span className="col-span-10 text-sm text-foreground">
                      {t.entry}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
