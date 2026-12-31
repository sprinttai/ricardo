import type { Metadata } from "next";
import Image from "next/image";
import { AboutCta } from "@/components/AboutCta";
import { ContentSection } from "@/components/ContentSection";
import { PageShell } from "@/components/PageShell";
import { certifications, experience, skillGroups } from "@/lib/experience";
import headshot from "../../../public/brand/headshots/ricardo-ramirez-product-builder.jpg";

export const metadata: Metadata = {
  title: "About Ricardo Ramirez | Product Builder & AI Consultant",
  description:
    "10+ years building products across GovTech, cybersecurity, and DevOps. Full-stack developer turned product leader, now Founder of Sprintt, an AI consulting firm in Freeport, FL.",
};

export default function AboutPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-5xl px-8 pt-32 pb-24 md:pt-36">
        <h1 className="text-foreground text-5xl leading-none font-semibold tracking-tighter sm:text-6xl md:text-8xl">
          I started as a developer. It still shows.
        </h1>

        <div className="my-16 grid gap-10 md:grid-cols-2 md:items-end md:gap-16">
          <Image
            src={headshot}
            alt="Ricardo Ramirez"
            priority
            placeholder="blur"
            sizes="(min-width: 768px) 448px, 100vw"
            className="aspect-[4/5] w-full rounded-xl object-cover object-top"
          />
          <div className="text-foreground space-y-5 text-xl leading-relaxed">
            <p>
              I&apos;m Ricardo Ramirez. I have spent 10+ years building
              products, and I now run Sprintt, an AI consulting firm in
              Freeport, Florida.
            </p>
            <p>
              Starting in code shapes how I scope work, talk to engineers, and
              know when something is actually hard versus just poorly defined.
            </p>
          </div>
        </div>

        <ContentSection heading="Background">
          <p>
            I started as a full-stack developer, working across ASP.NET, PHP,
            and Node.js before moving into product. It gives me the vocabulary
            to have real technical conversations, the instinct to catch scope
            creep before it lands in a sprint, and the credibility to push back
            when something is being over-engineered.
          </p>
          <p>
            Over the next 10 years I moved through every layer of product work:
            developer, Product Owner, Senior PM, Product Operations Manager. I
            have shipped in GovTech, cybersecurity, DevOps, and healthcare.
            Regulated environments, high-stakes compliance, complex enterprise
            customers. The kind of places where bad product decisions have real
            consequences.
          </p>
          <p>
            In 2025 I founded Sprintt, an AI consulting firm focused on helping
            companies build AI product strategies and operating models that hold
            up past the demo. I work hands-on with clients on LLM
            implementation, data governance, and AI-powered product development.
          </p>
          <p>
            Accountability is not a value I list. It is how I operate. I own
            outcomes, not just outputs, and I expect the same from the teams I
            work with.
          </p>
        </ContentSection>

        <ContentSection heading="Experience">
          <ol className="space-y-14">
            {experience.map((role) => (
              <li key={role.company}>
                <h3 className="text-foreground text-xl font-semibold tracking-tight">
                  {role.title}, {role.company}
                </h3>
                <p className="mt-1 text-sm">{role.period}</p>
                <ul className="marker:text-border mt-4 list-disc space-y-3 pl-5 text-base">
                  {role.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </ContentSection>

        <ContentSection heading="Skills">
          <dl className="space-y-6">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <dt className="text-foreground font-medium">{group.label}</dt>
                <dd className="mt-1 text-base">{group.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </ContentSection>

        <ContentSection heading="Education and certifications">
          <dl className="space-y-6">
            <div>
              <dt className="text-foreground font-medium">
                Bachelor of Science, Information Technology
              </dt>
              <dd className="text-base">University of West Florida</dd>
            </div>
            {certifications.map((c) => (
              <div key={c.name}>
                <dt className="text-foreground font-medium">{c.name}</dt>
                <dd className="text-base">{c.issuer}</dd>
              </div>
            ))}
          </dl>
        </ContentSection>
      </div>

      <AboutCta />
    </PageShell>
  );
}
