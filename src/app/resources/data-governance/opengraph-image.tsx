import { ogContentType, ogSize, renderGuideOg } from "@/lib/og";
import { getResource } from "@/lib/resources";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Data Governance for AI Teams";

export default function Image() {
  return renderGuideOg(getResource("data-governance")!);
}
