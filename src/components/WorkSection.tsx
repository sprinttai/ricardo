"use client";

import { motion } from "framer-motion";
import Link from "next/link";

type Card = {
  id: string;
  href: string;
  index: string;
  year: string;
  role: string;
  company: string;
  title: string;
  description: string;
  metric: { value: string; label: string };
  tags: string[];
};

const cards: Card[] = [
  {
    id: "govtech-ai",
    href: "/work/govtech-ai",
    index: "01",
    year: "2025",
    role: "Lead AI Consultant",
    company: "Confidential · via Sprintt",
    title: "Government, Simplified.",
    description:
      "Replaced exhausting multi-page intake forms with an accessible, AI-guided conversation for a GovTech platform.",
    metric: { value: "91%", label: "intake completion, up from 61%" },
    tags: ["GovTech", "AI Agent", "Accessibility"],
  },
  {
    id: "cloudbees",
    href: "/work/cloudbees",
    index: "02",
    year: "2025",
    role: "Senior Product Operations",
    company: "CloudBees",
    title: "Talk to Your Data.",
    description:
      "Gave PMs a natural-language interface over unified product, support, and usage data. Hours of manual synthesis, eliminated.",
    metric: { value: "40%", label: "faster time to insight" },
    tags: ["DevOps", "LLM", "Analytics"],
  },
  {
    id: "netwitness",
    href: "/work/netwitness",
    index: "03",
    year: "2023–2025",
    role: "Lead Product Operations",
    company: "NetWitness",
    title: "Building a Product Org.",
    description:
      "Introduced a product operating model, VoC program, and analytics backbone to a cybersecurity team running on assumptions.",
    metric: { value: "0 → 1", label: "research ops function" },
    tags: ["Cybersecurity", "Product Ops", "VoC"],
  },
  {
    id: "civix",
    href: "/work/civix",
    index: "04",
    year: "2021–2023",
    role: "Senior Product Manager",
    company: "Civix",
    title: "Go Elect.",
    description:
      "Turned fragmented state-specific election projects into a single, scalable multi-state platform.",
    metric: { value: "−15%", label: "fraud incidents" },
    tags: ["GovTech", "Elections", "Platform"],
  },
];

export function WorkSection() {
  return (
    <section id="work" className="px-6 md:px-8 py-28 md:py-36">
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
              §01 · Selected Work
            </p>
            <h2 className="font-serif italic text-5xl md:text-6xl tracking-tight text-foreground">
              Things that shipped.
            </h2>
          </div>
          <p className="text-sm text-muted max-w-sm leading-relaxed">
            A sample of work across GovTech, cybersecurity, and DevOps. Each
            case study has the full story, including what did not work.
          </p>
        </motion.div>

        <ul className="border-t border-border">
          {cards.map((card, i) => (
            <motion.li
              key={card.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: "easeOut", delay: i * 0.05 }}
              className="border-b border-border"
            >
              <Link
                href={card.href}
                className="group grid grid-cols-12 items-start gap-4 md:gap-8 py-8 md:py-10 transition-colors hover:bg-surface/60 -mx-4 px-4 md:-mx-6 md:px-6 rounded-lg"
              >
                <div className="col-span-12 md:col-span-3 flex flex-col gap-1">
                  <span className="text-[11px] font-mono text-muted tracking-widest">
                    {card.index}
                  </span>
                  <span className="text-xs font-mono text-muted">
                    {card.year}
                  </span>
                  <span className="text-xs text-muted">{card.role}</span>
                </div>

                <div className="col-span-12 md:col-span-6">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted mb-3">
                    {card.company}
                  </p>
                  <h3 className="font-serif text-3xl md:text-5xl leading-tight tracking-tight text-foreground group-hover:text-accent transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-4 text-sm md:text-base text-muted max-w-lg leading-relaxed">
                    {card.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {card.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono tracking-wide text-muted border border-border rounded-md px-2 py-0.5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="col-span-12 md:col-span-3 flex flex-col md:items-end md:text-right gap-1 mt-2 md:mt-0">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted">
                    Impact
                  </span>
                  <span className="display-serif text-4xl md:text-5xl text-foreground">
                    {card.metric.value}
                  </span>
                  <span className="text-xs text-muted max-w-[12rem] leading-relaxed">
                    {card.metric.label}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted group-hover:text-foreground transition-colors">
                    Read case study
                    <span
                      aria-hidden
                      className="transition-transform group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10 text-xs font-mono text-muted tracking-wide"
        >
          Additional references available on request.
        </motion.div>
      </div>
    </section>
  );
}
