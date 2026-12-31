import Link from "next/link";
import { ResourceList } from "@/components/ResourceList";
import { resources } from "@/lib/resources";

export function ResourcesTeaser() {
  return (
    <section className="mx-auto max-w-5xl px-8 pb-24 md:pb-32">
      <h2 className="text-foreground max-w-2xl text-4xl font-semibold tracking-tight">
        The guides I use in my own work, free to take
      </h2>
      <div className="mt-12">
        <ResourceList items={resources.slice(0, 3)} />
      </div>
      <Link
        href="/resources"
        className="text-foreground mt-8 inline-block font-medium underline underline-offset-4 hover:decoration-2"
      >
        See all {resources.length} guides
      </Link>
    </section>
  );
}
