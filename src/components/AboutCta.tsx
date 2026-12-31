import { ChevronField } from "@/components/ChevronField";

const button =
  "inline-flex rounded-lg px-6 py-3 text-sm font-medium transition-colors";

export function AboutCta() {
  return (
    <section
      data-nav="dark"
      className="bg-foreground text-background relative isolate"
    >
      <ChevronField tone="dark" flowing />
      <div className="mx-auto grid max-w-5xl gap-16 px-8 py-24 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">Hiring?</h2>
          <p className="text-background/70 mt-4 leading-relaxed">
            I am open to senior product and operations roles in regulated or
            technical environments.
          </p>
          <a
            href="https://www.linkedin.com/in/rdr7"
            target="_blank"
            rel="noopener noreferrer"
            className={`${button} border-background hover:bg-background hover:text-foreground mt-8 border`}
          >
            View LinkedIn
          </a>
        </div>
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">
            Need an AI consultant?
          </h2>
          <p className="text-background/70 mt-4 leading-relaxed">
            Sprintt works with companies building AI-powered products and
            operating models: LLM strategy, data governance, and product
            roadmaps.
          </p>
          <a
            href="https://sprintt.ai"
            target="_blank"
            rel="noopener noreferrer"
            className={`${button} bg-background text-foreground hover:bg-border mt-8`}
          >
            Visit Sprintt
          </a>
        </div>
      </div>
    </section>
  );
}
