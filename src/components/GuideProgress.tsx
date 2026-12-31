"use client";

import { motion, useScroll } from "framer-motion";

/** How far through the guide you are, along the top edge of the screen. */
export function GuideProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden
      style={{ scaleX: scrollYProgress }}
      className="bg-foreground fixed inset-x-0 top-0 z-60 h-1 origin-left"
    />
  );
}
