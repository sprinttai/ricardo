"use client";

import { useEffect, useState } from "react";

interface TOCItem {
  id: string;
  index: string;
  label: string;
}

export function GuideTOC({ items }: { items: TOCItem[] }) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -70% 0px", threshold: 0 },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="hidden lg:block">
      <nav
        aria-label="Table of contents"
        className="sticky top-28"
      >
        <p className="text-[11px] font-mono text-muted tracking-[0.22em] uppercase mb-5">
          In this guide
        </p>
        <ol className="space-y-2 border-l border-border">
          {items.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                className={`group block pl-4 -ml-px py-1 text-sm transition-colors border-l-2 ${
                  active === i.id
                    ? "text-foreground border-foreground"
                    : "text-muted border-transparent hover:text-foreground"
                }`}
              >
                <span className="font-mono text-[11px] tracking-wider mr-2 opacity-60">
                  {i.index}
                </span>
                {i.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
