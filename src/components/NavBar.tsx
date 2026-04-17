"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/resources", label: "Writing" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/80 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between">
          <Link
            href="/"
            aria-label="Ricardo Ramirez, home"
            className="group inline-flex items-center gap-3"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-foreground text-background text-[11px] font-semibold tracking-tight">
              RR
            </span>
            <span className="hidden sm:inline text-sm text-foreground tracking-tight">
              Ricardo Ramirez
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1 text-sm">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="px-3 py-2 text-muted hover:text-foreground rounded-md transition-colors"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              className="ml-3 inline-flex items-center gap-2 px-4 py-2 bg-foreground text-background rounded-md text-sm hover:bg-accent transition-colors"
            >
              Start a project
              <span aria-hidden className="text-[11px]">
                ↗
              </span>
            </Link>
          </div>

          <button
            className="md:hidden flex flex-col gap-1.5 p-2 -mr-2"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <span className="w-5 h-px bg-foreground block" />
            <span className="w-5 h-px bg-foreground block" />
            <span className="w-5 h-px bg-foreground block" />
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background px-6 py-5">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-foreground text-background text-[11px] font-semibold tracking-tight"
            >
              RR
            </Link>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="text-muted hover:text-foreground transition-colors text-2xl leading-none"
            >
              ×
            </button>
          </div>
          <nav className="mt-16 flex flex-col gap-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-4xl font-semibold tracking-tight text-foreground hover:text-muted transition-colors"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-8 inline-flex self-start items-center gap-2 px-5 py-3 bg-foreground text-background rounded-lg text-sm font-medium"
            >
              Start a project ↗
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
