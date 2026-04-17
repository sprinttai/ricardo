import Link from "next/link";

interface Props {
  index: string;
  year: string;
  company: string;
  role: string;
  tags: string[];
  title: React.ReactNode;
  intro: string;
}

export function CaseStudyHero({
  index,
  year,
  company,
  role,
  tags,
  title,
  intro,
}: Props) {
  return (
    <>
      <div className="pb-4">
        <Link
          href="/#work"
          className="text-xs font-mono text-muted hover:text-foreground transition-colors inline-flex items-center gap-2 tracking-wide"
        >
          <span aria-hidden>←</span>
          All work
        </Link>
      </div>

      <section className="pt-6 pb-16 md:pb-24 border-b border-border">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-start">
          <div className="md:col-span-8 space-y-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[11px] font-mono text-muted tracking-widest">
                {index}
              </span>
              <span className="h-px w-8 bg-hairline" aria-hidden />
              <span className="text-[11px] font-mono text-muted tracking-wider">
                {year} · {role}
              </span>
            </div>
            <p className="text-xs uppercase tracking-[0.22em] text-muted">
              {company}
            </p>
            <h1 className="display-serif text-5xl md:text-[7rem] leading-[0.9] text-foreground">
              {title}
            </h1>
            <p className="text-lg md:text-xl text-muted max-w-2xl leading-relaxed">
              {intro}
            </p>
          </div>

          <aside className="md:col-span-4">
            <div className="p-6 bg-surface rounded-xl border border-border">
              <p className="text-[11px] font-mono text-muted tracking-[0.22em] uppercase mb-4">
                At a glance
              </p>
              <dl className="space-y-3 text-sm">
                <div className="grid grid-cols-3 gap-2">
                  <dt className="text-muted text-xs col-span-1">Client</dt>
                  <dd className="col-span-2 text-foreground">{company}</dd>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <dt className="text-muted text-xs col-span-1">Year</dt>
                  <dd className="col-span-2 text-foreground">{year}</dd>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <dt className="text-muted text-xs col-span-1">Role</dt>
                  <dd className="col-span-2 text-foreground">{role}</dd>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border">
                  <dt className="text-muted text-xs col-span-1">Focus</dt>
                  <dd className="col-span-2 flex flex-wrap gap-1.5">
                    {tags.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono tracking-wide text-muted border border-border rounded-md px-2 py-0.5"
                      >
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
