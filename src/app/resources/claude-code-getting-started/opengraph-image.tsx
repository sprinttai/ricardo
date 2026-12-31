import { ogContentType, ogSize, renderGuideOg } from "@/lib/og";
import { getResource } from "@/lib/resources";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Your First Project in Claude Code";

export default function Image() {
  return renderGuideOg(getResource("claude-code-getting-started")!);
}
