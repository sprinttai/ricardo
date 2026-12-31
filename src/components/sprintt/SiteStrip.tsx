import Image from "next/image";
import { sites } from "@/lib/sites";

/** The websites in one row: what it is, how fast it went live, and a link. */
export function SiteStrip() {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
      {sites.map((site) => (
        <li key={site.url}>
          <a
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <span className="relative block aspect-[8/5] overflow-hidden rounded-lg">
              <Image
                src={site.image}
                alt={site.alt}
                fill
                sizes="(min-width: 1024px) 240px, 50vw"
                className="object-cover object-left transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
            </span>
            <span className="mt-4 block text-xl leading-none font-semibold tracking-tight lg:text-2xl">
              {site.pace}
            </span>
            <span className="mt-1.5 block text-sm leading-snug text-white/75">
              {site.paceLabel}
            </span>
            <span className="mt-3 block text-sm font-medium underline decoration-white/40 underline-offset-4 group-hover:decoration-current">
              {site.name}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
