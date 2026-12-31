import { Deck } from "@/components/deck/Deck";

export function DemoSection() {
  return (
    <section id="demos" className="border-border border-t">
      <div className="mx-auto max-w-5xl px-8 py-24 md:py-32">
        <h2 className="text-foreground max-w-3xl text-4xl leading-none font-semibold tracking-tighter md:text-6xl">
          Try the work yourself
        </h2>
        <p className="text-muted mt-5 max-w-xl text-lg leading-snug">
          Pick a slide and press Ship it. It turns into a small working version
          of what I built.
        </p>
        <div className="mt-12">
          <Deck />
        </div>
      </div>
    </section>
  );
}
