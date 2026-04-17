import { renderGuideOg, ogSize, ogContentType } from "@/lib/og";
import { getResource } from "@/lib/resources";

export const runtime = "edge";
export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Data Governance for AI Teams";

export default async function Image() {
  const r = getResource("data-governance")!;
  return renderGuideOg({
    title: r.title,
    tag: r.tag,
    readingTime: r.readingTime,
  });
}
