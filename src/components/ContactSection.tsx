"use client";

import { motion } from "framer-motion";
import { useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

export function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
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
      const json = await res.json();
      setError(json.error ?? "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="px-8 py-32 max-w-5xl mx-auto border-t border-border">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="space-y-6 mb-16"
      >
        <p className="text-xs text-muted tracking-widest uppercase">Contact</p>
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-foreground max-w-2xl leading-tight">
          Got a problem worth solving?
        </h2>
        <p className="text-muted max-w-md leading-relaxed">
          Whether you need a product leader, an AI strategy, or just want to pressure-test an idea, reach out.
        </p>
      </motion.div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-xs text-muted tracking-widest uppercase">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            className="px-4 py-3 bg-surface border border-border rounded-lg text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-foreground/40 transition-colors"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-xs text-muted tracking-widest uppercase">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="your@email.com"
            className="px-4 py-3 bg-surface border border-border rounded-lg text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-foreground/40 transition-colors"
          />
        </div>

        <div className="flex flex-col gap-2 md:col-span-2">
          <label htmlFor="message" className="text-xs text-muted tracking-widest uppercase">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="Tell me what you're working on..."
            className="px-4 py-3 bg-surface border border-border rounded-lg text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-foreground/40 transition-colors resize-none"
          />
        </div>

        <div className="md:col-span-2 flex items-center gap-4">
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
            {status !== "sending" && (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            )}
          </button>

          {status === "success" && (
            <p className="text-sm text-muted">Message sent. I will be in touch.</p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-500">{error}</p>
          )}
        </div>
      </motion.form>
    </section>
  );
}
