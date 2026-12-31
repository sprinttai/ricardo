import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ResourceList } from "@/components/ResourceList";
import { SprinttCta } from "@/components/SprinttCta";
import { resources } from "@/lib/resources";

export const metadata: Metadata = {
  title: "Resources | Ricardo Ramirez",
  description:
    "Guides, frameworks, and playbooks from Ricardo Ramirez on AI, product operations, and the emerging Product Builder role.",
};

const groups = [
  {
    heading: "Product and strategy",
    items: resources.filter((r) => r.tag !== "Claude Code"),
  },
  {
    heading: "Claude Code",
    items: resources.filter((r) => r.tag === "Claude Code"),
  },
];

export default function ResourcesPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-5xl px-8 pt-32 pb-24 md:pt-36">
        <h1 className="text-foreground text-5xl leading-none font-semibold tracking-tighter sm:text-6xl md:text-8xl">
          Built to share.
        </h1>
        <p className="text-muted mt-10 max-w-2xl text-xl leading-relaxed">
          These are the frameworks, guides, and playbooks I use in my own work.
          I am sharing them because the best way to raise the bar is to give
          people better tools.
        </p>

        {groups.map((g) => (
          <section key={g.heading} className="mt-20">
            <h2 className="text-foreground mb-6 text-2xl font-semibold tracking-tight">
              {g.heading}
            </h2>
            <ResourceList items={g.items} />
          </section>
        ))}
      </div>

      <SprinttCta
        heading="Want expert help, not just a guide?"
        body="Sprintt is my AI consulting firm. We help product teams implement AI strategy, build operating models, and move faster."
      />
    </PageShell>
  );
}
