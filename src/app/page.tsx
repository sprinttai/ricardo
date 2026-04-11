export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 bg-background/80 backdrop-blur-sm border-b border-border">
        <span className="text-sm font-semibold tracking-tight text-foreground">RR</span>
        <div className="flex items-center gap-8 text-sm text-muted">
          <a href="#work" className="hover:text-foreground transition-colors">Work</a>
          <a href="#about" className="hover:text-foreground transition-colors">About</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col justify-center min-h-screen px-8 max-w-5xl mx-auto pt-24">
        <p className="text-sm text-muted tracking-widest uppercase mb-6">Product Builder · Founder & Lead AI Consultant</p>
        <h1 className="text-6xl md:text-8xl font-semibold tracking-tight text-foreground leading-none mb-8">
          Ricardo<br />Ramirez
        </h1>
        <p className="text-lg text-muted max-w-xl leading-relaxed mb-12">
          10+ years shipping B2C, B2B, and B2B2C SaaS products. I turn ambiguous problems into clear roadmaps and shipping teams.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="#work"
            className="inline-flex items-center px-6 py-3 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-accent transition-colors"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="inline-flex items-center px-6 py-3 border border-border text-foreground text-sm font-medium rounded-lg hover:bg-surface transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="px-8 py-32 max-w-5xl mx-auto">
        <p className="text-xs text-muted tracking-widest uppercase mb-4">Selected Work</p>
        <h2 className="text-4xl font-semibold tracking-tight text-foreground mb-16">Case Studies</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Placeholder case study cards — replace with real work */}
          {["Product A", "Product B", "Product C", "Product D"].map((name) => (
            <div
              key={name}
              className="group p-8 bg-surface rounded-xl border border-border hover:border-foreground/20 transition-colors cursor-pointer"
            >
              <div className="w-10 h-10 rounded-lg bg-border mb-6" />
              <h3 className="text-lg font-semibold text-foreground mb-2">{name}</h3>
              <p className="text-sm text-muted">Case study description goes here.</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-8 py-32 max-w-5xl mx-auto border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <p className="text-xs text-muted tracking-widest uppercase mb-4">About</p>
            <h2 className="text-4xl font-semibold tracking-tight text-foreground mb-6">The full picture</h2>
          </div>
          <div className="text-muted leading-relaxed space-y-4">
            <p>
              I started as a full-stack developer — ASP.NET, PHP, Node.js — before moving into product leadership. That technical foundation changes how I work with engineers and what I can actually build.
            </p>
            <p>
              Over the last decade I&apos;ve led discovery, owned roadmaps, and shipped across B2C, B2B, and B2B2C environments. My edge is accountability: I own outcomes, not just outputs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-8 py-32 max-w-5xl mx-auto border-t border-border">
        <p className="text-xs text-muted tracking-widest uppercase mb-4">Contact</p>
        <h2 className="text-4xl font-semibold tracking-tight text-foreground mb-6">Let&apos;s talk.</h2>
        <a
          href="mailto:ricardo@sprintt.ai"
          className="inline-flex items-center gap-2 text-lg font-medium text-foreground hover:text-muted transition-colors"
        >
          ricardo@sprintt.ai →
        </a>
      </section>

      {/* Footer */}
      <footer className="px-8 py-8 border-t border-border">
        <div className="max-w-5xl mx-auto flex items-center justify-between text-xs text-muted">
          <span>© {new Date().getFullYear()} Ricardo Ramirez</span>
          <a href="https://www.linkedin.com/in/rdr7" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">LinkedIn</a>
        </div>
      </footer>
    </main>
  );
}
