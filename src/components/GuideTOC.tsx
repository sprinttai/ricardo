"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TOCItem {
  id: string;
  label: string;
}

export function GuideTOC({ items }: { items: TOCItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries.find((e) => e.isIntersecting);
        if (first) setActive(first.target.id);
      },
      { rootMargin: "-96px 0px -70% 0px" }
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="hidden lg:block">
      <nav aria-label="In this guide" className="sticky top-28">
        <p className="text-foreground text-sm font-semibold">In this guide</p>
        <ol className="mt-4 space-y-3">
          {items.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                aria-current={active === i.id ? "location" : undefined}
                className={cn(
                  "block text-sm leading-snug transition-colors",
                  active === i.id
                    ? "text-foreground font-medium"
                    : "text-muted hover:text-foreground"
                )}
              >
                {i.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
