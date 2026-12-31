"use client";

import { useState } from "react";
import { ChevronField } from "@/components/ChevronField";

type Status = "idle" | "sending" | "success" | "error";

const field =
  "w-full rounded-lg border border-muted bg-white px-4 py-3 text-base text-foreground placeholder:text-muted";
const topics = [
  "AI Strategy",
  "Product Ops",
  "Embedded Build",
  "Advisory",
  "Other",
];
const required = ["name", "email", "message"];
const fallbackError =
  "Your message did not send. Try again, or reach me on LinkedIn.";

export function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(0);

  /** The field behind the form lines up as the message comes together. */
  function measure(e: React.FormEvent<HTMLFormElement>) {
    const { elements } = e.currentTarget;
    const done = required.filter((name) =>
      (elements.namedItem(name) as HTMLInputElement).checkValidity()
    );
    setReady(done.length / required.length);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    const { topic, message, ...sender } = Object.fromEntries(
      new FormData(form)
    );

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...sender,
          message: `[${topic}] ${message}`,
        }),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => null);
        throw new Error(json?.error);
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      const message =
        err instanceof Error && !(err instanceof TypeError) ? err.message : "";
      setError(message || fallbackError);
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="border-border relative isolate border-t">
      <ChevronField progress={ready} />
      <div className="mx-auto grid max-w-5xl gap-12 px-8 py-24 md:grid-cols-2 md:gap-16 md:py-32">
        <div>
          <h2 className="text-foreground text-5xl leading-none font-semibold tracking-tighter md:text-6xl">
            Got a problem worth solving?
          </h2>
          <p className="text-muted mt-6 max-w-sm text-lg leading-relaxed">
            Whether you need a product leader, an AI strategy, or just want to
            pressure-test an idea, reach out. I read every message and reply
            within 48 hours.
          </p>
          <a
            href="mailto:ricardo@sprintt.ai"
            className="text-foreground mt-6 block w-fit font-medium underline underline-offset-4 hover:decoration-2"
          >
            ricardo@sprintt.ai
          </a>
          <a
            href="https://www.linkedin.com/in/rdr7"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground mt-3 inline-block font-medium underline underline-offset-4 hover:decoration-2"
          >
            Message me on LinkedIn
          </a>
        </div>

        <form onSubmit={handleSubmit} onInput={measure} className="space-y-6">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              className={field}
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className={field}
            />
          </div>
          <div>
            <label htmlFor="topic" className="mb-2 block text-sm font-medium">
              What do you need?
            </label>
            <select id="topic" name="topic" className={field}>
              {topics.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium">
              What are you working on?
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className={field}
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="bg-foreground text-background hover:bg-foreground/80 rounded-lg px-8 py-4 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
          <p role="status" className="text-foreground text-sm empty:hidden">
            {status === "success" && "Message sent. I will reply by email."}
            {status === "error" && error}
          </p>
        </form>
      </div>
    </section>
  );
}
