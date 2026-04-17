import { renderGuideOg, ogSize, ogContentType } from "@/lib/og";
import { getResource } from "@/lib/resources";

export const runtime = "edge";
export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Your First Project in Claude Code";

export default async function Image() {
  const r = getResource("claude-code-getting-started")!;
  return renderGuideOg({
    title: r.title,
    tag: r.tag,
    readingTime: r.readingTime,
  });
}
