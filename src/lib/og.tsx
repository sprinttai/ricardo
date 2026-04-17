import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

interface GuideOgParams {
  title: string;
  tag: string;
  readingTime: number;
  featured?: boolean;
}

export function renderGuideOg({
  title,
  tag,
  readingTime,
  featured,
}: GuideOgParams) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#FAFAFA",
          color: "#09090B",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "18px",
            color: "#71717A",
            fontFamily: "sans-serif",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "40px",
                height: "40px",
                background: "#09090B",
                color: "#FAFAFA",
                borderRadius: "6px",
                fontSize: "15px",
                fontWeight: 600,
                letterSpacing: 0,
              }}
            >
              RR
            </span>
            <span>Ricardo Ramirez</span>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <span
              style={{
                padding: "6px 14px",
                border: "1px solid #E4E4E7",
                borderRadius: "6px",
                fontSize: "15px",
              }}
            >
              {tag}
            </span>
            {featured && (
              <span
                style={{
                  padding: "6px 14px",
                  background: "#09090B",
                  color: "#FAFAFA",
                  borderRadius: "6px",
                  fontSize: "15px",
                  letterSpacing: "0.16em",
                }}
              >
                Featured
              </span>
            )}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <div
            style={{
              fontSize: title.length > 40 ? "82px" : "108px",
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              maxWidth: "1060px",
            }}
          >
            {title}
            <span style={{ color: "#71717A" }}>.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "18px",
            color: "#71717A",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            fontFamily: "sans-serif",
            borderTop: "1px solid #E4E4E7",
            paddingTop: "24px",
          }}
        >
          <span>ricardobuilds.com</span>
          <span>{readingTime} min read · Writing by RR</span>
        </div>
      </div>
    ),
    { ...ogSize },
  );
}
