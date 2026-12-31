import { ogContentType, ogSize, renderGuideOg } from "@/lib/og";
import { getResource } from "@/lib/resources";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "The PM Prompt Guide";

export default function Image() {
  return renderGuideOg(getResource("prompt-guide")!);
}
