"use client";

import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section id="about" className="px-8 py-32 max-w-5xl mx-auto border-t border-border">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <p className="text-xs text-muted tracking-widest uppercase mb-16">About</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          className="space-y-6"
        >
          <h2 className="text-4xl font-semibold tracking-tight text-foreground">The full picture</h2>
          <div className="text-muted leading-relaxed space-y-4">
            <p>
              I started as a full-stack developer (ASP.NET, PHP, Node.js). That background is not a footnote. It shapes how I scope work, talk to engineers, and know when something is actually hard versus just poorly defined.
            </p>
            <p>
              Over 10 years I moved through every layer of product: developer, Product Owner, Senior PM, Product Operations Manager. That path gave me range. I can run discovery, coach a team, fix a broken process, or go heads-down on a roadmap that actually reflects reality.
            </p>
            <p>
              Accountability is not a value I list. It is how I operate. I own outcomes, not just outputs, and I expect the same from the teams I work with.
            </p>
          </div>
          <div className="pt-4 border-t border-border space-y-6">
            <div>
              <p className="text-xs text-muted tracking-widest uppercase mb-2">Based in</p>
              <p className="text-sm text-muted">Freeport, FL. Serving the Emerald Coast and Northwest Florida.</p>
            </div>
            <div>
            <p className="text-xs text-muted tracking-widest uppercase mb-3">Currently</p>
            <div className="flex items-center gap-3">
              <img
                src="/brand/logos/png/Black logo - no background.png"
                alt="Sprintt"
                className="h-5 w-auto"
              />
              <span className="text-sm text-muted">Founder &amp; Lead AI Consultant</span>
            </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
        >
          <img
            src="/brand/headshots/ricardo-ramirez-product-builder.jpg"
            alt="Ricardo Ramirez"
            className="w-full max-w-sm rounded-xl object-cover object-top aspect-[3/4]"
          />
        </motion.div>
      </div>
    </section>
  );
}
