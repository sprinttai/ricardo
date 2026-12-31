"use client";

import { useEffect, useRef } from "react";
import { createField, type Field } from "@/lib/field/field";
import { cn } from "@/lib/utils";

interface ChevronFieldProps {
  tone?: "light" | "dark";
  /** Already lined up and moving forward, for closing bands. */
  flowing?: boolean;
  /** 0 to 1: how much of the field the reader has lined up. */
  progress?: number;
  className?: string;
}

/**
 * A quiet, moving background. Put it first inside a section with `relative isolate`.
 * It fades around the section's own text, rests while off screen and holds still for
 * visitors who ask for less motion.
 */
export function ChevronField({
  tone = "light",
  flowing = false,
  progress = 0,
  className,
}: ChevronFieldProps) {
  const holder = useRef<HTMLDivElement>(null);
  const field = useRef<Field | null>(null);
  const share = useRef(progress);

  useEffect(() => {
    const el = holder.current;
    const host = el?.parentElement;
    if (!el || !host) return;

    const canvas = document.createElement("canvas");
    canvas.className = "size-full";
    el.append(canvas);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const engine = createField(host, canvas, { tone, flowing, still });
    if (!engine) return () => canvas.remove();
    field.current = engine;
    engine.lineUp(share.current);

    let seen = false;
    const watch = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      if (seen) engine.start();
      else engine.stop();
    });
    watch.observe(el);

    let timer = 0;
    const sized = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = window.setTimeout(() => seen && engine.resize(), 150);
    });
    sized.observe(host);

    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      engine.point(e.clientX - box.left, e.clientY - box.top, true);
    };
    const leave = () => engine.point(0, 0, false);
    host.addEventListener("pointermove", move, { passive: true });
    host.addEventListener("pointerleave", leave);

    return () => {
      watch.disconnect();
      sized.disconnect();
      clearTimeout(timer);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      engine.dispose();
      canvas.remove();
      field.current = null;
    };
  }, [tone, flowing]);

  useEffect(() => {
    share.current = progress;
    field.current?.lineUp(progress);
  }, [progress]);

  return (
    <div
      ref={holder}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 -z-10", className)}
    />
  );
}
