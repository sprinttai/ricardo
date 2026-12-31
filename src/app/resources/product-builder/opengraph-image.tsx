import { ogContentType, ogSize, renderGuideOg } from "@/lib/og";
import { getResource } from "@/lib/resources";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "The Product Builder";

export default function Image() {
  return renderGuideOg(getResource("product-builder")!);
}
