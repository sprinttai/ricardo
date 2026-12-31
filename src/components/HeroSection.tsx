import Image from "next/image";
import headshot from "../../public/brand/headshots/ricardo-ramirez-product-builder.jpg";
import { ChevronField } from "@/components/ChevronField";
import { ResultsBoard } from "./ResultsBoard";

/** Who I am and what I change, on one screen. */
export function HeroSection() {
  return (
    <section className="relative isolate">
      <ChevronField />
      <div className="mx-auto max-w-5xl px-8 pt-22 pb-20 md:pt-28 md:pb-28">
        <h1 className="text-foreground text-[clamp(2.25rem,10.4vw,3.5rem)] leading-[0.98] font-semibold tracking-tighter md:text-7xl md:leading-[0.98]">
          Strategy without execution is just a slide deck.
        </h1>

        <div className="mt-6 flex flex-col gap-6 md:mt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Image
              src={headshot}
              alt=""
              priority
              sizes="64px"
              className="size-14 shrink-0 rounded-full object-cover object-top md:size-16"
            />
            <p className="text-foreground max-w-md text-base leading-snug md:text-lg">
              I&apos;m Ricardo Ramirez. I take AI products from discovery to
              delivery, and I own what ships.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-6">
            <a
              href="#contact"
              className="bg-foreground text-background hover:bg-accent/85 rounded-lg px-6 py-3 text-sm font-medium transition-colors"
            >
              Get in touch
            </a>
            <a
              href="#work"
              className="text-foreground text-sm font-medium underline underline-offset-4 hover:decoration-2"
            >
              See my work
            </a>
          </div>
        </div>

        <ResultsBoard />
      </div>
    </section>
  );
}
