import { ogContentType, ogSize, renderGuideOg } from "@/lib/og";
import { getResource } from "@/lib/resources";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Claude Code: The Full Picture";

export default function Image() {
  return renderGuideOg(getResource("claude-code-guide")!);
}
