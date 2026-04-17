import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 md:px-8 pt-20 pb-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3"
              aria-label="Home"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-foreground text-background text-xs font-semibold tracking-tight">
                RR
              </span>
              <span className="text-foreground tracking-tight">
                Ricardo Ramirez
              </span>
            </Link>
            <p className="text-sm text-muted max-w-sm leading-relaxed">
              Product Builder, Founder of Sprintt. Writing about the parts of
              AI and product work that actually matter.
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="text-[11px] font-mono tracking-[0.24em] uppercase text-muted mb-4">
              Site
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/#work"
                  className="text-foreground hover:text-muted transition-colors"
                >
                  Work
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="text-foreground hover:text-muted transition-colors"
                >
                  Writing
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-foreground hover:text-muted transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="text-foreground hover:text-muted transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="text-[11px] font-mono tracking-[0.24em] uppercase text-muted mb-4">
              Elsewhere
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://sprintt.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-muted transition-colors inline-flex items-center gap-2"
                >
                  Sprintt <span aria-hidden>↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/rdr7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-muted transition-colors inline-flex items-center gap-2"
                >
                  LinkedIn <span aria-hidden>↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/sprinttai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-muted transition-colors inline-flex items-center gap-2"
                >
                  GitHub <span aria-hidden>↗</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:ricardo@sprintt.ai"
                  className="text-foreground hover:text-muted transition-colors"
                >
                  ricardo@sprintt.ai
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs font-mono text-muted">
          <div className="flex flex-wrap items-center gap-3">
            <span>© {new Date().getFullYear()} Ricardo Ramirez</span>
            <span className="text-hairline" aria-hidden>
              /
            </span>
            <span>Freeport, FL</span>
            <span className="text-hairline" aria-hidden>
              /
            </span>
            <span>Built with Claude Code</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
            <span>Available for a new engagement this quarter</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
