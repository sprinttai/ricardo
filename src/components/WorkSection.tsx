"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Chev } from "@/components/Chev";
import { career, scale, type Role } from "@/lib/career";
import { getCaseStudy } from "@/lib/case-studies";
import { cn } from "@/lib/utils";

const columns = "lg:grid lg:grid-cols-[14rem_1fr_19rem] lg:gap-10";

/** My career drawn to scale, with what changed in each role. */
export function WorkSection() {
  return (
    <section id="work" className="mx-auto max-w-5xl px-8 py-24 md:py-32">
      <h2 className="text-foreground max-w-3xl text-4xl leading-none font-semibold tracking-tighter md:text-6xl">
        Twelve years, and what changed in each role
      </h2>

      <div className="relative mt-12 md:mt-16">
        <div aria-hidden className={cn("text-muted mb-3 text-xs", columns)}>
          <p className="relative h-4 lg:col-start-2">
            {scale.map((s) => (
              <span key={s.year} className={cn("absolute", s.at)}>
                {s.year}
              </span>
            ))}
            <span className="absolute right-0">Now</span>
          </p>
        </div>
        <ol>
          {career.map((role, i) => (
            <RoleRow key={role.company} role={role} order={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function RoleRow({ role, order }: { role: Role; order: number }) {
  const studies = role.studies.map(getCaseStudy);
  const change = studies[0]?.change;

  return (
    <li className={cn("border-border border-t py-7 lg:items-center", columns)}>
      <div>
        <h3 className="text-foreground text-xl font-semibold tracking-tight">
          {role.company}
        </h3>
        <p className="text-muted mt-1 text-sm leading-snug">{role.role}</p>
        <p className="text-muted mt-1 text-sm">{role.years}</p>
      </div>

      <div
        aria-hidden
        className="bg-border/60 relative my-5 h-7 [--tip:0.5rem] lg:my-0 lg:h-9"
      >
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{
            duration: 0.6,
            delay: order * 0.05,
            ease: [0.65, 0, 0.15, 1],
          }}
          className={cn(
            "bg-foreground chev-shape absolute inset-y-0 min-w-4 origin-left",
            role.bar
          )}
        />
      </div>

      <div>
        <p className="text-foreground flex items-center gap-2 text-2xl leading-none font-semibold tracking-tight whitespace-nowrap">
          {change ? (
            <>
              <span className="text-muted">{change.before}</span>
              <Chev label="to" />
              {change.after}
            </>
          ) : (
            role.result?.value
          )}
        </p>
        <p className="text-muted mt-2 text-sm">
          {change?.label ?? role.result?.label}
        </p>
        {studies.length > 0 && (
          <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium">
            {studies.map((s) => (
              <Link
                key={s.slug}
                href={`/work/${s.slug}`}
                className="text-foreground py-1 underline underline-offset-4 hover:decoration-2"
              >
                {s.title}
              </Link>
            ))}
          </p>
        )}
      </div>
    </li>
  );
}
