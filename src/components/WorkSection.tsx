"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const cards = [
  {
    id: "govtech-ai",
    href: "/work/govtech-ai",
    company: "Confidential Client",
    title: "Government, Simplified",
    description: "Replaced repetitive intake forms with an AI-guided conversational experience for a GovTech platform serving users with disabilities.",
    tags: ["Lead AI Consultant", "GovTech"],
  },
  {
    id: "cloudbees",
    href: "/work/cloudbees",
    company: "CloudBees",
    title: "Talk to Your Data",
    description: "Gave product managers a natural language interface to unified data across all sources, eliminating hours of manual synthesis per week.",
    tags: ["Senior Product Ops", "DevOps"],
  },
  {
    id: "netwitness",
    href: "/work/netwitness",
    company: "NetWitness",
    title: "Building a Product Org",
    description: "Introduced a product operating model, VoC program, and data-driven decision making to a cybersecurity org running on assumptions.",
    tags: ["Lead Product Ops", "Cybersecurity"],
  },
  {
    id: "civix",
    href: "/work/civix",
    company: "Civix",
    title: "Go Elect",
    description: "Turned fragmented state-specific election projects into a scalable multi-state product.",
    tags: ["Senior PM", "GovTech"],
  },
];

export function WorkSection() {
  return (
    <section id="work" className="px-8 py-32 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <p className="text-xs text-muted tracking-widest uppercase mb-4">Selected Work</p>
        <h2 className="text-4xl font-semibold tracking-tight text-foreground mb-16">Case Studies</h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card, i) => {
          const inner = (
            <>
              {card.company && (
                <p className="text-xs text-muted tracking-widest uppercase mb-4">{card.company}</p>
              )}
              <h3 className="text-lg font-semibold text-foreground mb-2">{card.title}</h3>
              <p className="text-sm text-muted mb-6">{card.description}</p>
              {card.tags.length > 0 && (
                <div className="flex gap-2 flex-wrap">
                  {card.tags.map((tag) => (
                    <span key={tag} className="text-xs text-muted border border-border rounded-md px-2 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </>
          );

          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.1 }}
            >
              {card.href ? (
                <Link
                  href={card.href}
                  className="group block p-8 bg-surface rounded-xl border border-border hover:border-foreground/20 transition-colors"
                >
                  {inner}
                </Link>
              ) : (
                <div className="p-8 bg-surface rounded-xl border border-border opacity-40">
                  {inner}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
