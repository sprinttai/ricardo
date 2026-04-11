"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { resources } from "@/lib/resources";

const featured = resources.find((r) => r.featured)!;
const others = resources.filter((r) => !r.featured).slice(0, 3);

export function ResourcesTeaser() {
  return (
    <section className="px-8 py-32 max-w-5xl mx-auto border-t border-border">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex items-end justify-between mb-16"
      >
        <div>
          <p className="text-xs text-muted tracking-widest uppercase mb-4">Resources</p>
          <h2 className="text-4xl font-semibold tracking-tight text-foreground">
            Thinking out loud on<br />product, AI, and what comes next.
          </h2>
        </div>
        <Link
          href="/resources"
          className="hidden md:inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors shrink-0"
        >
          View all
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Featured */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          className="md:col-span-2"
        >
          <Link href={`/resources/${featured.slug}`} className="group block h-full p-8 bg-foreground rounded-xl hover:bg-accent transition-colors">
            <span className="text-xs tracking-widest uppercase text-background/60 border border-background/20 rounded-md px-3 py-1 mb-6 inline-block">
              {featured.tag}
            </span>
            <h3 className="text-2xl font-semibold tracking-tight text-background mt-4 mb-3 leading-tight">
              {featured.title}
            </h3>
            <p className="text-sm text-background/60 leading-relaxed mb-8">{featured.description}</p>
            <p className="text-sm text-background/50 group-hover:text-background/80 transition-colors inline-flex items-center gap-2">
              Read the guide
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </p>
          </Link>
        </motion.div>

        {/* Others */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
          className="flex flex-col gap-6"
        >
          {others.map((r) => (
            <Link
              key={r.slug}
              href={`/resources/${r.slug}`}
              className="group flex-1 p-6 bg-surface rounded-xl border border-border hover:border-foreground/20 transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="text-xs tracking-widest uppercase text-muted mb-3 inline-block">{r.tag}</span>
                <h4 className="text-sm font-semibold text-foreground leading-snug">{r.title}</h4>
              </div>
              <p className="text-xs text-muted group-hover:text-foreground transition-colors inline-flex items-center gap-1 mt-4">
                Read
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </p>
            </Link>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="mt-8 md:hidden"
      >
        <Link href="/resources" className="text-sm text-muted hover:text-foreground transition-colors inline-flex items-center gap-2">
          View all resources
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </motion.div>
    </section>
  );
}
