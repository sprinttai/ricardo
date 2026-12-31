import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

interface OgParams {
  title: string;
  subtitle: string;
  footer: string;
}

/** Link preview for guides: big type, with the site's double chevron. */
export function renderOg({ title, subtitle, footer }: OgParams) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: "#09090B",
        color: "#FAFAFA",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ display: "flex", fontSize: "32px", fontWeight: 600 }}>
          Ricardo Ramirez
        </div>
        <svg viewBox="0 0 109.4 100" width="70" height="64" fill="#FAFAFA">
          <path d="M0 0h36.4l30.3 50-30.3 50H0l30.3-50z" />
          <path d="M42.4 0h36.4l30.3 50-30.3 50H42.4l30.3-50z" />
        </svg>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 24 ? "92px" : "120px",
            lineHeight: 1,
            letterSpacing: "-4px",
            fontWeight: 600,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", fontSize: "36px", color: "#A1A1AA" }}>
          {subtitle}
        </div>
      </div>
      <div style={{ display: "flex", fontSize: "26px", color: "#A1A1AA" }}>
        {footer}
      </div>
    </div>,
    ogSize
  );
}

export function renderGuideOg(guide: {
  title: string;
  subtitle: string;
  readingTime: number;
}) {
  return renderOg({
    title: guide.title,
    subtitle: guide.subtitle,
    footer: `ricardobuilds.com, ${guide.readingTime} minute read`,
  });
}
