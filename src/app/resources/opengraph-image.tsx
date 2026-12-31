import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Guides by Ricardo Ramirez";

export default function Image() {
  return renderOg({
    title: "Built to share.",
    subtitle:
      "Guides and playbooks on AI, product and the Product Builder role.",
    footer: "ricardobuilds.com/resources",
  });
}
