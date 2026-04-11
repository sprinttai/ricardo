"use client";

import { useState, useEffect } from "react";

export function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/#work", label: "Work" },
    { href: "/resources", label: "Resources" },
    { href: "/about", label: "About" },
    { href: "/#contact", label: "Contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 transition-all duration-300 ${
          scrolled ? "bg-background/90 backdrop-blur-sm border-b border-border" : "bg-transparent"
        }`}
      >
        <a href="#" className="text-sm font-semibold tracking-tight text-foreground">
          RR
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8 text-sm text-muted">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-foreground transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <span className="w-5 h-px bg-foreground block" />
          <span className="w-5 h-px bg-foreground block" />
          <span className="w-5 h-px bg-foreground block" />
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background px-8 py-6">
          <div className="flex items-center justify-between mb-16">
            <a href="#" className="text-sm font-semibold tracking-tight text-foreground">
              RR
            </a>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="text-muted hover:text-foreground transition-colors text-2xl leading-none"
            >
              ×
            </button>
          </div>
          <nav className="flex flex-col gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-4xl font-semibold tracking-tight text-foreground hover:text-muted transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
