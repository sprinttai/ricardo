"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { Demo } from "@/components/demos";
import { getCaseStudy } from "@/lib/case-studies";
import { cn } from "@/lib/utils";
import { Slide } from "./Slide";
import { slides } from "./slides";

export function Deck() {
  const [index, setIndex] = useState(0);
  const [shipped, setShipped] = useState(false);
  const slide = slides[index];

  return (
    <>
      <section
        aria-label="Five strategy slides, and the working products behind them"
        className="border-foreground bg-surface overflow-hidden rounded-xl border"
      >
        <div className="bg-foreground text-background flex items-center justify-between gap-4 py-3 pr-3 pl-5">
          <p aria-live="polite" className="truncate text-sm">
            {shipped ? "Shipped. Try it." : "ai-strategy-final-v7.pptx"}
          </p>
          <button
            type="button"
            onClick={() => setShipped(!shipped)}
            className={cn(
              "shrink-0 rounded-lg px-5 py-2 text-sm font-medium transition-colors",
              shipped
                ? "text-background/70 hover:text-background"
                : "bg-background text-foreground hover:bg-border"
            )}
          >
            {shipped ? "Back to slides" : "Ship it"}
          </button>
        </div>

        <div className="grid md:grid-cols-[11rem_1fr]">
          <ol className="border-border grid grid-cols-5 gap-1.5 border-b p-3 md:flex md:flex-col md:gap-3 md:border-r md:border-b-0 md:p-4">
            {slides.map((s, i) => (
              <li key={s.slug}>
                <Thumbnail
                  label={getCaseStudy(s.slug).title}
                  title={s.title}
                  short={s.short}
                  active={i === index}
                  shipped={shipped}
                  onSelect={() => setIndex(i)}
                />
              </li>
            ))}
          </ol>

          <div className="grid min-h-[34rem] md:min-h-[37rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${slide.slug}-${shipped}`}
                initial={shipped ? { opacity: 0, scale: 1.04 } : { opacity: 0 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  shipped ? { opacity: 0, scale: 0.94, y: 32 } : { opacity: 0 }
                }
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="grid min-w-0"
              >
                {shipped ? <Demo slug={slide.slug} /> : <Slide slide={slide} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <div className="mt-4 flex flex-col justify-between gap-3 text-sm md:flex-row">
        <p className="text-muted">
          The slides are made up. The demos are simplified versions of real
          work, running on sample data.
        </p>
        <Link
          href={`/work/${slide.slug}`}
          className={cn(
            "shrink-0 font-medium underline underline-offset-4",
            !shipped && "invisible"
          )}
        >
          Read the case study
        </Link>
      </div>
    </>
  );
}

interface ThumbnailProps {
  label: string;
  title: string;
  short: string;
  active: boolean;
  shipped: boolean;
  onSelect: () => void;
}

function Thumbnail({
  label,
  title,
  short,
  active,
  shipped,
  onSelect,
}: ThumbnailProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-current={active}
      className={cn(
        "flex w-full flex-col justify-between rounded-md border px-1 py-2.5 text-center transition-colors md:aspect-[16/10] md:p-3 md:text-left",
        shipped ? "bg-accent text-background" : "text-foreground bg-white",
        active
          ? "border-foreground ring-foreground ring-offset-surface ring-2 ring-offset-2"
          : "border-border",
        !active &&
          (shipped ? "bg-accent/70 hover:bg-accent" : "hover:border-muted")
      )}
    >
      <span className="hidden text-xs leading-snug font-medium md:block">
        {shipped ? label : title}
      </span>
      <span className="text-xs font-medium md:hidden">{short}</span>
      <span aria-hidden className="hidden space-y-1 md:block">
        <span
          className={cn(
            "block h-1 w-3/4 rounded-full",
            shipped ? "bg-background/60" : "bg-border"
          )}
        />
        <span
          className={cn(
            "block h-1 w-1/2 rounded-full",
            shipped ? "bg-background/60" : "bg-border"
          )}
        />
      </span>
    </button>
  );
}
