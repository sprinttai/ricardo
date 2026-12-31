import Image from "next/image";
import Link from "next/link";
import { ChevronField } from "@/components/ChevronField";
import { SiteStrip } from "./sprintt/SiteStrip";
import { YearTrack } from "./sprintt/YearTrack";

const link =
  "font-medium underline underline-offset-4 hover:decoration-2 text-background";

export function SprinttSection() {
  return (
    <section
      id="sprintt"
      data-nav="dark"
      className="bg-foreground text-background relative isolate scroll-mt-0"
    >
      <ChevronField tone="dark" className="bottom-auto h-176" />
      <div className="mx-auto max-w-5xl px-8 py-24 md:py-32">
        <Image
          src="/brand/logos/svg/White logo - no background.svg"
          alt="Sprintt"
          width={140}
          height={37}
          unoptimized
          className="h-9 w-auto"
        />
        <h2 className="mt-8 max-w-3xl text-4xl leading-none font-semibold tracking-tighter md:text-6xl">
          My AI consulting firm. Here is one client&apos;s year.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-snug text-white/75">
          A GovTech software company, name confidential. I worked with each team
          in turn: product, design, testing, then training.
        </p>

        <div className="mt-14 md:mt-16">
          <YearTrack />
        </div>
        <p className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
          <Link href="/work/govtech-delivery" className={link}>
            Read the full case study
          </Link>
          <a
            href="https://sprintt.ai"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            Visit Sprintt
          </a>
        </p>

        <h3 className="mt-24 mb-8 text-2xl font-semibold tracking-tight md:mt-28 md:text-3xl">
          Sprintt builds websites too. These four are live.
        </h3>
        <SiteStrip />
      </div>
    </section>
  );
}
