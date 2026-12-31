"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

/** Longest the old page is held on screen while the next one loads. */
const HOLD = 1200;

/**
 * The next page wipes over this one, led by the point of a chevron. Going home
 * wipes back the other way.
 */
export function PageTransitions() {
  const router = useRouter();
  const pathname = usePathname();
  const arrived = useRef<(() => void) | null>(null);

  useEffect(() => {
    arrived.current?.();
    arrived.current = null;
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("a");
      const plain = !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
      if (!link || !plain || e.button !== 0 || e.defaultPrevented) return;
      if (link.target === "_blank" || link.hasAttribute("download")) return;

      const url = new URL(link.href);
      const here = window.location;
      if (url.origin !== here.origin || url.pathname === here.pathname) return;
      if (!document.startViewTransition) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      e.preventDefault();
      const root = document.documentElement;
      root.dataset.turn = url.pathname === "/" ? "back" : "on";

      document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            arrived.current = resolve;
            setTimeout(resolve, HOLD);
            router.push(url.pathname + url.search + url.hash);
          })
      );
    };
    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, [router]);

  return null;
}
