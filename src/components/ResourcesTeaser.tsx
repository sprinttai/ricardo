"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { resources } from "@/lib/resources";

const featured = resources.find((r) => r.featured)!;
const others = resources.filter((r) => !r.featured).slice(0, 4);

export function ResourcesTeaser() {
  return (
    <section
      aria-label="Writing and guides"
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
              §06 · Writing
            </p>
            <h2 className="font-serif italic text-5xl md:text-6xl tracking-tight text-foreground">
              Thinking out loud.
            </h2>
          </div>
          <Link
            href="/resources"
            className="group hidden md:inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors"
          >
            All writing
            <span
              aria-hidden
              className="transition-transform group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="md:col-span-7"
          >
            <Link
              href={`/resources/${featured.slug}`}
              className="group block h-full p-8 md:p-10 bg-foreground rounded-xl hover:bg-accent transition-colors relative overflow-hidden"
            >
              <div
                aria-hidden
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #FAFAFA 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              />
              <div className="relative flex flex-col h-full">
                <div className="flex flex-wrap items-center gap-3 mb-8">
                  <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-background/60 border border-background/20 rounded-md px-2.5 py-1">
                    Featured
                  </span>
                  <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-background/50">
                    {featured.tag}
                  </span>
                  <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-background/50">
                    {featured.readingTime} min read
                  </span>
                </div>
                <h3 className="font-serif text-3xl md:text-5xl leading-tight tracking-tight text-background">
                  {featured.title}.
                </h3>
                <p className="mt-4 text-base md:text-lg text-background/70 max-w-lg leading-relaxed">
                  {featured.description}
                </p>
                <p className="mt-10 text-sm text-background/60 group-hover:text-background transition-colors inline-flex items-center gap-2">
                  Read the guide
                  <span
                    aria-hidden
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </p>
              </div>
            </Link>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="md:col-span-5 flex flex-col gap-0 border border-border rounded-xl divide-y divide-border bg-surface/50"
          >
            {others.map((r, i) => (
              <li key={r.slug}>
                <Link
                  href={`/resources/${r.slug}`}
                  className="group flex items-start gap-4 p-5 md:p-6 hover:bg-surface transition-colors"
                >
                  <span className="text-[11px] font-mono text-muted tracking-widest pt-1 w-8 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted mb-1.5">
                      {r.tag} · {r.readingTime} min
                    </p>
                    <p className="text-sm md:text-base font-medium text-foreground leading-snug group-hover:text-accent transition-colors">
                      {r.title}
                    </p>
                    <p className="text-xs text-muted mt-1 line-clamp-1">
                      {r.subtitle}
                    </p>
                  </div>
                  <span
                    aria-hidden
                    className="text-muted pt-1 transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="md:hidden mt-8">
          <Link
            href="/resources"
            className="text-sm text-muted hover:text-foreground transition-colors inline-flex items-center gap-2"
          >
            All writing →
          </Link>
        </div>
      </div>
    </section>
  );
}
