"use client";

import { motion, useScroll } from "framer-motion";
import { useRef } from "react";

export interface Milestone {
  when: string;
  what: string;
}

/** A line that fills as you read down it. */
export function Timeline({ items }: { items: Milestone[] }) {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start 0.6", "end 0.6"],
  });

  return (
    <ol ref={list} className="relative space-y-12 pl-10">
      <span aria-hidden className="bg-border absolute inset-y-2 left-0 w-px" />
      <motion.span
        aria-hidden
        style={{ scaleY: scrollYProgress }}
        className="bg-foreground absolute inset-y-2 left-0 w-px origin-top"
      />
      {items.map((m) => (
        <li key={m.when} className="relative">
          <motion.span
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "0px 0px -40% 0px" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="bg-foreground absolute top-3 -left-10 h-0.5 w-6 origin-left"
          />
          <h3 className="text-foreground text-xl font-semibold tracking-tight">
            {m.when}
          </h3>
          <p className="mt-2">{m.what}</p>
        </li>
      ))}
    </ol>
  );
}
