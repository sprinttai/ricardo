"use client";

import { useState } from "react";

const button =
  "border-foreground text-foreground hover:bg-foreground hover:text-background rounded-lg border px-4 py-2 text-sm font-medium transition-colors";

export function GuideShareBar({
  slug,
  title,
}: {
  slug: string;
  title: string;
}) {
  const [copied, setCopied] = useState(false);
  const url = `https://ricardobuilds.com/resources/${slug}`;
  const shareUrl = encodeURIComponent(url);
  const tweet = encodeURIComponent(`${title} by @rdr7`);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className={button}
      >
        Share on LinkedIn
      </a>
      <a
        href={`https://twitter.com/intent/tweet?text=${tweet}&url=${shareUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className={button}
      >
        Share on X
      </a>
      <button type="button" onClick={copy} className={button}>
        <span aria-live="polite">{copied ? "Link copied" : "Copy link"}</span>
      </button>
    </div>
  );
}
