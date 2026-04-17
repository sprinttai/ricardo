"use client";

import { motion } from "framer-motion";
import { useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

const projectTypes = ["AI Strategy", "Product Ops", "Embedded Build", "Advisory", "Other"];

export function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [projectType, setProjectType] = useState<string>("AI Strategy");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: `[${projectType}] ${
        (form.elements.namedItem("message") as HTMLTextAreaElement).value
      }`,
    };

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      setStatus("success");
      form.reset();
    } else {
      const json = await res.json().catch(() => ({}));
      setError(json.error ?? "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="px-6 md:px-8 py-28 md:py-36 border-t border-border"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="md:col-span-5 space-y-8"
        >
          <div>
            <p className="text-[11px] font-mono tracking-[0.24em] uppercase text-muted mb-4">
              §07 · Contact
            </p>
            <h2 className="font-serif italic text-5xl md:text-6xl leading-[1.05] tracking-tight text-foreground">
              Got a problem <br />
              worth solving?
            </h2>
          </div>
          <p className="text-muted leading-relaxed text-base md:text-lg max-w-md">
            Whether you need a product leader, an AI strategy, or just want
            to pressure-test an idea, reach out. I read every message and
            reply within 48 hours.
          </p>
          <dl className="space-y-4 pt-4 border-t border-border">
            <div className="grid grid-cols-3 gap-4">
              <dt className="text-[11px] font-mono tracking-[0.2em] uppercase text-muted">
                Email
              </dt>
              <dd className="col-span-2 text-sm text-foreground">
                <a
                  className="hover:text-accent underline underline-offset-4 decoration-border"
                  href="mailto:ricardo@sprintt.ai"
                >
                  ricardo@sprintt.ai
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <dt className="text-[11px] font-mono tracking-[0.2em] uppercase text-muted">
                Linked
              </dt>
              <dd className="col-span-2 text-sm text-foreground">
                <a
                  className="hover:text-accent underline underline-offset-4 decoration-border"
                  href="https://www.linkedin.com/in/rdr7"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  linkedin.com/in/rdr7
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <dt className="text-[11px] font-mono tracking-[0.2em] uppercase text-muted">
                Based
              </dt>
              <dd className="col-span-2 text-sm text-foreground">
                Freeport, FL · Remote worldwide
              </dd>
            </div>
          </dl>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.1 }}
          className="md:col-span-7 bg-surface border border-border rounded-2xl p-6 md:p-8 flex flex-col gap-5"
        >
          <div>
            <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-muted mb-3">
              Engagement type
            </p>
            <div className="flex flex-wrap gap-2">
              {projectTypes.map((t) => (
                <button
                  type="button"
                  key={t}
                  onClick={() => setProjectType(t)}
                  aria-pressed={projectType === t}
                  className={`text-xs px-3 py-1.5 rounded-md border transition-colors ${
                    projectType === t
                      ? "bg-foreground text-background border-foreground"
                      : "bg-background text-muted border-border hover:border-foreground/30"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-2">
              <span className="text-[11px] font-mono text-muted tracking-[0.2em] uppercase">
                Name
              </span>
              <input
                name="name"
                type="text"
                required
                placeholder="Your name"
                className="px-4 py-3 bg-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-foreground/40 transition-colors"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[11px] font-mono text-muted tracking-[0.2em] uppercase">
                Email
              </span>
              <input
                name="email"
                type="email"
                required
                placeholder="you@company.com"
                className="px-4 py-3 bg-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-foreground/40 transition-colors"
              />
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="text-[11px] font-mono text-muted tracking-[0.2em] uppercase">
              What are you working on?
            </span>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="A paragraph is plenty. I will reply with questions."
              className="px-4 py-3 bg-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-foreground/40 transition-colors resize-none"
            />
          </label>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-accent transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "sending" ? "Sending..." : "Send message"}
              {status !== "sending" && <span aria-hidden>→</span>}
            </button>
            {status === "success" && (
              <p className="text-sm text-muted">
                Message sent. I will be in touch.
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-600">{error}</p>
            )}
            {status === "idle" && (
              <p className="text-xs text-muted">
                Usually reply within 48 hours.
              </p>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
