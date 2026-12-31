import { ChevronField } from "@/components/ChevronField";

/** Closing band for resource pages. */
export function SprinttCta({
  heading,
  body,
}: {
  heading: string;
  body: string;
}) {
  return (
    <section
      data-nav="dark"
      className="bg-foreground text-background relative isolate"
    >
      <ChevronField tone="dark" flowing />
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-8 py-20 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold tracking-tight">{heading}</h2>
          <p className="text-background/70 mt-4 leading-relaxed">{body}</p>
        </div>
        <a
          href="https://sprintt.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-background text-foreground hover:bg-border shrink-0 self-start rounded-lg px-6 py-3 text-sm font-medium transition-colors md:self-auto"
        >
          Visit Sprintt
        </a>
      </div>
    </section>
  );
}
