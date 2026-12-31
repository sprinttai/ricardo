const results = [
  {
    job: "Requirements",
    before: "5 days",
    after: "30 min",
    note: "with AI, 85% verified",
  },
  {
    job: "First prototype",
    before: "8 hours",
    after: "1 hour",
    note: "and it is real code",
  },
  {
    job: "Intakes completed",
    before: "61%",
    after: "91%",
    note: "guided by AI",
  },
];

/** Before and after in one look. The black side opens once, chevron first. */
export function ResultsBoard() {
  return (
    <figure className="mt-10 md:mt-12">
      <div className="border-foreground relative overflow-hidden rounded-xl border bg-white [--band:0.5rem] [--gap:0.25rem] [--split:42%] [--tip:1.75rem] md:[--band:1.25rem] md:[--gap:0.5rem] md:[--split:44%] md:[--tip:4rem]">
        <span
          aria-hidden
          className="bg-foreground chev-shape motion-safe:animate-arrive absolute inset-y-0 left-(--split) w-[calc(var(--band)+var(--tip))]"
        />
        <span
          aria-hidden
          className="bg-foreground chev-notch motion-safe:animate-open absolute inset-y-0 right-0 left-[calc(var(--split)+var(--band)+var(--gap))]"
        />
        <ul className="relative grid py-3 md:py-5">
          {results.map((r) => (
            <li
              key={r.job}
              className="grid grid-cols-[var(--split)_1fr] items-end py-3 md:py-4"
            >
              <p className="pl-4 md:pl-8">
                <span className="text-muted block text-xs md:text-base">
                  {r.job}
                </span>
                <span className="mt-1 block text-[1.75rem] leading-none font-semibold tracking-tighter md:text-6xl">
                  {r.before}
                </span>
              </p>
              <p className="text-background motion-safe:animate-arrive pl-[calc(var(--band)+var(--gap)+var(--tip)+0.5rem)] md:pl-[calc(var(--band)+var(--gap)+var(--tip)+2rem)]">
                <span className="sr-only">became </span>
                <span className="mb-1 block text-xs text-white/75 md:text-base">
                  {r.note}
                </span>
                <span className="block text-[1.75rem] leading-none font-semibold tracking-tighter md:text-6xl">
                  {r.after}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="text-muted mt-4 text-sm">
        From confidential GovTech work through{" "}
        <a
          href="#sprintt"
          className="text-foreground font-medium underline underline-offset-4 hover:decoration-2"
        >
          Sprintt
        </a>
        , my AI consulting firm.
      </figcaption>
    </figure>
  );
}
