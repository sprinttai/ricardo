import Link from "next/link";
import type { Resource } from "@/lib/resources";

export function ResourceList({ items }: { items: Resource[] }) {
  return (
    <ul className="border-foreground border-t">
      {items.map((r) => (
        <li key={r.slug} className="border-border border-b">
          <Link
            href={`/resources/${r.slug}`}
            className="group grid gap-2 py-7 md:grid-cols-[1fr_24rem] md:gap-12"
          >
            <h3 className="text-foreground group-hover:decoration-foreground text-xl font-semibold tracking-tight underline decoration-transparent decoration-2 underline-offset-4 transition-colors md:text-2xl">
              {r.title}
            </h3>
            <div>
              <p className="text-muted leading-relaxed">{r.description}</p>
              <p className="text-foreground mt-2 text-sm">
                {r.readingTime} minute read
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
