import Image from "next/image";
import Link from "next/link";
import headshot from "../../public/brand/headshots/ricardo-ramirez-product-builder.jpg";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-8 py-24 md:py-32">
      <div className="grid gap-12 md:grid-cols-[24rem_1fr] md:gap-16">
        <Image
          src={headshot}
          alt="Ricardo Ramirez"
          placeholder="blur"
          sizes="(min-width: 768px) 384px, 100vw"
          className="aspect-[4/5] w-full rounded-xl object-cover object-top"
        />
        <div className="flex flex-col justify-center">
          <h2 className="text-foreground text-4xl font-semibold tracking-tight">
            I started as a developer. It still shows.
          </h2>
          <div className="text-muted mt-6 space-y-4 leading-relaxed">
            <p>
              That background shapes how I scope work, talk to engineers, and
              know when something is actually hard versus just poorly defined.
            </p>
            <p>
              Over 10 years I moved through every layer of product: developer,
              Product Owner, Senior PM, Product Operations Manager. I can run
              discovery, coach a team, fix a broken process, or go heads-down on
              a roadmap that reflects reality.
            </p>
            <p>
              Accountability is not a value I list. It is how I operate. I own
              outcomes, not just outputs, and I expect the same from the teams I
              work with.
            </p>
          </div>
          <Link
            href="/about"
            className="text-foreground mt-8 self-start font-medium underline underline-offset-4 hover:decoration-2"
          >
            Read my full background
          </Link>
        </div>
      </div>
    </section>
  );
}
